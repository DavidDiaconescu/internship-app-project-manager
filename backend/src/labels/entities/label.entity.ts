import {
  Column,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { Project } from '../../projects/entities/project.entity.js';
import { Task } from '../../tasks/entities/task.entity.js';
import { LabelColor } from './label-color.enum.js';

@Entity('label')
@Unique(['projectId', 'labelName'])
export class Label {
  @PrimaryGeneratedColumn()
  labelId: number;

  @Column({ type: 'varchar', length: 50 })
  labelName: string;

  @Column({ type: 'varchar', length: 7, default: LabelColor.BLUE })
  labelColor: LabelColor;

  @Column()
  projectId: number;

  @ManyToOne(() => Project, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'projectId' })
  project: Project;

  @ManyToMany(() => Task, (task) => task.labels)
  @JoinTable({
    name: 'taskLabel',
    joinColumn: { name: 'labelId', referencedColumnName: 'labelId' },
    inverseJoinColumn: { name: 'taskId', referencedColumnName: 'taskId' },
  })
  tasks: Task[];
}
