import { ProjectStatus } from './project-status.enum.js';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity({ name: 'project' })
export class Project {
  @PrimaryGeneratedColumn({ name: 'project-id' })
  projectId: number;

  // length matches the DTO rule (max 100), so the database enforces it too
  @Column({ name: 'project-name', length: 100 })
  projectName: string;

  @Column({
    name: 'project-description',
    type: 'varchar',
    length: 500,
    nullable: true,
  })
  projectDescription?: string | null;

  @Column({
    name: 'project-status',
    type: 'enum',
    enum: ProjectStatus,
    enumName: 'project-status-enum',
    default: ProjectStatus.ACTIVE,
  })
  projectStatus: ProjectStatus;

  @CreateDateColumn({ name: 'created-at', type: 'timestamptz' })
  createdAt: Date;
}
