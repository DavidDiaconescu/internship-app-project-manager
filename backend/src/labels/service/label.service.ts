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

const DUPLICATE_LABEL_MESSAGE =
  'A label with this name already exists in this project';

@Injectable()
export class LabelService {
  constructor(
    private readonly labelRepo: LabelRepo,
    private readonly projectService: ProjectService,
  ) {}

  async create(projectId: number, dto: CreateLabelDto): Promise<Label> {
    await this.assertProjectIsActive(projectId);
    return rejectDuplicate(
      () => this.labelRepo.create(projectId, dto),
      DUPLICATE_LABEL_MESSAGE,
    );
  }

  async findAll(projectId: number): Promise<Label[]> {
    await this.projectService.findOne(projectId);
    return this.labelRepo.findAll(projectId);
  }

  async findOne(id: number): Promise<Label> {
    const found = await this.labelRepo.findOne(id);
    if (!found) {
      throw new NotFoundException(`Label with id ${id} not found`);
    }
    return found;
  }

  findByIds(ids: number[]): Promise<Label[]> {
    return this.labelRepo.findByIds(ids);
  }

  async update(id: number, dto: UpdateLabelDto): Promise<Label> {
    const label = await this.findOne(id);
    await this.assertProjectIsActive(label.projectId);
    await rejectDuplicate(
      () => this.labelRepo.update(id, dto),
      DUPLICATE_LABEL_MESSAGE,
    );
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const label = await this.findOne(id);
    await this.assertProjectIsActive(label.projectId);
    await this.labelRepo.remove(id);
  }

  private async assertProjectIsActive(projectId: number): Promise<void> {
    const project = await this.projectService.findOne(projectId);
    if (project.projectStatus !== ProjectStatus.ACTIVE) {
      throw new BadRequestException(
        'Labels can only be changed on active projects',
      );
    }
  }
}
