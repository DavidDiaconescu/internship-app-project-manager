import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToMany,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  Index,
} from 'typeorm';
import { Label } from '../../labels/entities/label.entity.js';
import { TaskComment } from '../../comments/entities/task-comment.entity.js';
import { Project } from '../../projects/entities/project.entity.js';
import { TaskPriority } from './task-priority.enum.js';
import { TaskStatus } from './task-status.enum.js';

@Entity('task')
export class Task {
  @PrimaryGeneratedColumn()
  taskId: number;

  @Column({ type: 'varchar' })
  taskName: string;

  @Column({ type: 'varchar', nullable: true })
  taskDescription: string | null;

  @Column({ type: 'enum', enum: TaskStatus, default: TaskStatus.TO_DO })
  taskStatus: TaskStatus;

  @Column({ type: 'enum', enum: TaskPriority, default: TaskPriority.LOW })
  taskPriority: TaskPriority;

  @Column({ type: 'date', nullable: true })
  taskDueDate: string | null;

  @Column()
  @Index()
  projectId: number;

  @ManyToOne(() => Project, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'projectId' })
  project: Project;

  @ManyToMany(() => Label, (label) => label.tasks)
  labels: Label[];

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @OneToMany(() => TaskComment, (comment) => comment.task)
  comments: TaskComment[];
}
