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
import { LABEL_NAME_MAX } from '../../common/constants/label.constants.js';

@Entity('label')
@Unique(['projectId', 'labelName'])
export class Label {
  @PrimaryGeneratedColumn()
  labelId: number;

  @Column({ type: 'varchar', length: LABEL_NAME_MAX })
  labelName: string;

  @Column({ type: 'enum', enum: LabelColor, default: LabelColor.BLUE })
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
