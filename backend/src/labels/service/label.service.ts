import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { QueryFailedError } from 'typeorm';
import { Label } from '../entities/label.entity.js';
import { CreateLabelDto } from '../dto/create-label.dto.js';
import { UpdateLabelDto } from '../dto/update-label.dto.js';
import { LabelRepo } from '../repository/label.repository.js';
import { ProjectService } from '../../projects/service/project.service.js';
import { ProjectStatus } from '../../projects/entities/project-status.enum.js';

// Postgres code for a duplicate label name in the same project
const UNIQUE_VIOLATION = '23505';

@Injectable()
export class LabelService {
  constructor(
    private readonly labelRepo: LabelRepo,
    private readonly projectService: ProjectService,
  ) {}

  async create(projectId: number, dto: CreateLabelDto): Promise<Label> {
    await this.assertProjectIsActive(projectId);
    return this.rejectDuplicateName(() =>
      this.labelRepo.create(projectId, dto),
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
    await this.rejectDuplicateName(() => this.labelRepo.update(id, dto));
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

  private async rejectDuplicateName<T>(action: () => Promise<T>): Promise<T> {
    try {
      return await action();
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        (error.driverError as { code?: string }).code === UNIQUE_VIOLATION
      ) {
        throw new ConflictException(
          'A label with this name already exists in this project',
        );
      }
      throw error;
    }
  }
}
