import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Label } from '../entities/label.entity.js';
import { CreateLabelDto } from '../dto/create-label.dto.js';
import { UpdateLabelDto } from '../dto/update-label.dto.js';
import { LabelRepo } from '../repository/label.repository.js';
import { ProjectService } from '../../projects/service/project.service.js';
import { ProjectStatus } from '../../projects/entities/project-status.enum.js';
import { rejectDuplicate } from '../../common/database/unique-violation.js';
import { ProjectAccessService } from '../../members/service/project-access.service.js';
import { MemberRole } from '../../members/entities/member-role.enum.js';

const DUPLICATE_LABEL_MESSAGE =
  'A label with this name already exists in this project';

@Injectable()
export class LabelService {
  constructor(
    private readonly labelRepo: LabelRepo,
    private readonly projectService: ProjectService,
    private readonly projectAccess: ProjectAccessService,
  ) {}

  async create(
    projectId: number,
    dto: CreateLabelDto,
    userId: number,
  ): Promise<Label> {
    await this.projectAccess.assertOwner(projectId, userId);
    await this.assertProjectIsActive(projectId);
    return rejectDuplicate(
      () => this.labelRepo.create(projectId, dto),
      DUPLICATE_LABEL_MESSAGE,
    );
  }

  async findAll(projectId: number, userId: number): Promise<Label[]> {
    await this.projectAccess.getRole(projectId, userId);
    return this.labelRepo.findAll(projectId);
  }

  async findOneForUser(id: number, userId: number): Promise<Label> {
    const { label } = await this.findWithRole(id, userId);
    return label;
  }

  findByIds(ids: number[]): Promise<Label[]> {
    return this.labelRepo.findByIds(ids);
  }

  async update(
    id: number,
    dto: UpdateLabelDto,
    userId: number,
  ): Promise<Label> {
    const { label, role } = await this.findWithRole(id, userId);
    this.projectAccess.assertOwnerRole(role);
    await this.assertProjectIsActive(label.projectId);
    await rejectDuplicate(
      () => this.labelRepo.update(id, dto),
      DUPLICATE_LABEL_MESSAGE,
    );
    return this.findOne(id);
  }

  async remove(id: number, userId: number): Promise<void> {
    const { label, role } = await this.findWithRole(id, userId);
    this.projectAccess.assertOwnerRole(role);
    await this.assertProjectIsActive(label.projectId);
    await this.labelRepo.remove(id);
  }

  private async findOne(id: number): Promise<Label> {
    const found = await this.labelRepo.findOne(id);
    if (!found) {
      throw new NotFoundException(`Label with id ${id} not found`);
    }
    return found;
  }

  private async findWithRole(
    id: number,
    userId: number,
  ): Promise<{ label: Label; role: MemberRole }> {
    const label = await this.labelRepo.findOne(id);
    const role =
      label && (await this.projectAccess.findRole(label.projectId, userId));
    if (!label || !role) {
      throw new NotFoundException(`Label with id ${id} not found`);
    }
    return { label, role };
  }

  private async assertProjectIsActive(projectId: number): Promise<void> {
    const project =
      await this.projectService.findOneWithoutAccessCheck(projectId);
    if (project.projectStatus !== ProjectStatus.ACTIVE) {
      throw new BadRequestException(
        'Labels can only be changed on active projects',
      );
    }
  }
}
