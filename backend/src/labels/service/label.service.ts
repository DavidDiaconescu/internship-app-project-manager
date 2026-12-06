import { Injectable, NotFoundException } from '@nestjs/common';
import { Label } from '../entities/label.entity.js';
import { CreateLabelDto } from '../dto/create-label.dto.js';
import { UpdateLabelDto } from '../dto/update-label.dto.js';
import { LabelRepo } from '../repository/label.repository.js';
import { rejectDuplicate } from '../../common/database/unique-violation.js';
import { ProjectAccessService } from '../../members/service/project-access.service.js';
import type { ResourceAccess } from '../../members/types/member.types.js';

const DUPLICATE_LABEL_MESSAGE =
  'A label with this name already exists in this project';
const READ_ONLY_LABELS_MESSAGE =
  'Labels can only be changed on active projects';

@Injectable()
export class LabelService {
  constructor(
    private readonly labelRepo: LabelRepo,
    private readonly projectAccess: ProjectAccessService,
  ) {}

  async create(
    projectId: number,
    dto: CreateLabelDto,
    userId: number,
  ): Promise<Label> {
    const { role, project } = await this.projectAccess.getAccess(
      projectId,
      userId,
    );
    this.projectAccess.assertOwnerRole(role);
    this.projectAccess.assertActive(project, READ_ONLY_LABELS_MESSAGE);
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
    const { resource: label } = await this.findWithAccess(id, userId);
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
    const { role, project } = await this.findWithAccess(id, userId);
    this.projectAccess.assertOwnerRole(role);
    this.projectAccess.assertActive(project, READ_ONLY_LABELS_MESSAGE);
    await rejectDuplicate(
      () => this.labelRepo.update(id, dto),
      DUPLICATE_LABEL_MESSAGE,
    );
    return this.findOne(id);
  }

  async remove(id: number, userId: number): Promise<void> {
    const { role, project } = await this.findWithAccess(id, userId);
    this.projectAccess.assertOwnerRole(role);
    this.projectAccess.assertActive(project, READ_ONLY_LABELS_MESSAGE);
    await this.labelRepo.remove(id);
  }

  private async findOne(id: number): Promise<Label> {
    const found = await this.labelRepo.findOne(id);
    if (!found) {
      throw new NotFoundException(`Label with id ${id} not found`);
    }
    return found;
  }

  private async findWithAccess(
    id: number,
    userId: number,
  ): Promise<ResourceAccess<Label>> {
    return this.projectAccess.requireResourceAccess(
      await this.labelRepo.findOne(id),
      userId,
      `Label with id ${id} not found`,
    );
  }
}
