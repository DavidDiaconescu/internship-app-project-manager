import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Task } from './task.entity.js';
import { TaskStatus } from './task-status.enum.js';
import { User } from '../../users/entities/user.entity.js';

@Entity('taskStatusChange')
export class TaskStatusChange {
  @PrimaryGeneratedColumn()
  statusChangeId: number;

  @Column()
  @Index()
  taskId: number;

  @ManyToOne(() => Task, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'taskId' })
  task: Task;

  @Column({ type: 'enum', enum: TaskStatus, nullable: true })
  fromStatus: TaskStatus | null;

  @Column({ type: 'enum', enum: TaskStatus })
  toStatus: TaskStatus;

  @CreateDateColumn({ type: 'timestamptz' })
  changedAt: Date;

  @Column({ type: 'int', nullable: true })
  userId: number | null;

  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'userId' })
  user: User | null;
}
