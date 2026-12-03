import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Label } from '../entities/label.entity.js';

@Injectable()
export class LabelRepo {
  constructor(
    @InjectRepository(Label)
    private readonly repository: Repository<Label>,
  ) {}

  create(projectId: number, data: Partial<Label>): Promise<Label> {
    const label = this.repository.create({ ...data, projectId });
    return this.repository.save(label);
  }

  findAll(projectId: number): Promise<Label[]> {
    return this.repository.find({
      where: { projectId },
      order: { labelName: 'ASC' },
    });
  }

  findOne(id: number): Promise<Label | null> {
    return this.repository.findOneBy({ labelId: id });
  }

  findByIds(ids: number[]): Promise<Label[]> {
    return this.repository.findBy({ labelId: In(ids) });
  }

  async update(id: number, data: Partial<Label>): Promise<void> {
    const changes = Object.fromEntries(
      Object.entries(data).filter(([, value]) => value !== undefined),
    ) as Partial<Label>;

    if (Object.keys(changes).length > 0) {
      await this.repository.update(id, changes);
    }
  }

  async remove(id: number): Promise<void> {
    await this.repository.delete(id);
  }
}
