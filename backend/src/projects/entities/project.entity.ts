import { ProjectStatus } from './project-status.enum.js';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('project')
export class Project {
  @PrimaryGeneratedColumn()
  projectId!: number;

  @Column({ type: 'varchar' })
  projectName!: string;

  @Column({ type: 'varchar', nullable: true })
  projectDescription!: string | null;

  @Column({ type: 'enum', enum: ProjectStatus, default: ProjectStatus.ACTIVE })
  projectStatus!: ProjectStatus;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;
}
