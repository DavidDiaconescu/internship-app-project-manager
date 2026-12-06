import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
  Unique,
} from 'typeorm';
import { Project } from '../../projects/entities/project.entity.js';
import { User } from '../../users/entities/user.entity.js';
import { MemberRole } from './member-role.enum.js';

@Entity('projectMember')
@Unique(['projectId', 'userId'])
@Index(['projectId'], {
  unique: true,
  where: `"memberRole" = '${MemberRole.OWNER}'`,
})
export class ProjectMember {
  @PrimaryGeneratedColumn()
  projectMemberId: number;

  @Column()
  projectId: number;

  @ManyToOne(() => Project, (project) => project.members, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'projectId' })
  project: Relation<Project>;

  @Column()
  @Index()
  userId: number;

  @ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ type: 'enum', enum: MemberRole, default: MemberRole.MEMBER })
  memberRole: MemberRole;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;
}
