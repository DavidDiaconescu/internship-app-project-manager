import { ProjectStatus } from './project-status.enum.js';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { ProjectMember } from '../../members/entities/project-member.entity.js';

@Entity('project')
export class Project {
  @PrimaryGeneratedColumn()
  projectId: number;

  @Column({ type: 'varchar' })
  projectName: string;

  @Column({ type: 'varchar', nullable: true })
  projectDescription: string | null;

  @Column({ type: 'enum', enum: ProjectStatus, default: ProjectStatus.ACTIVE })
  projectStatus: ProjectStatus;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @OneToMany(() => ProjectMember, (member) => member.project, {
    cascade: ['insert'],
  })
  members: ProjectMember[];
}
