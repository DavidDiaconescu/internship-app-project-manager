import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Task } from '../../tasks/entities/task.entity.js';
import { User } from '../../users/entities/user.entity.js';
import { SESSION_NOTE_MAX } from '../../common/constants/work-session.constants.js';

@Entity('workSession')
@Index(['userId'], { unique: true, where: '"endedAt" IS NULL' })
export class WorkSession {
  @PrimaryGeneratedColumn()
  sessionId: number;

  @Column()
  @Index()
  taskId: number;

  @ManyToOne(() => Task, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'taskId' })
  task: Task;

  @Column()
  @Index()
  userId: number;

  @ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @CreateDateColumn({ type: 'timestamptz' })
  startedAt: Date;

  @Column({ type: 'timestamptz', nullable: true })
  endedAt: Date | null;

  @Column({ type: 'varchar', length: SESSION_NOTE_MAX, nullable: true })
  note: string | null;
}
