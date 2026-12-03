import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import {
  EMAIL_MAX,
  USER_NAME_MAX,
} from '../../common/constants/auth.constants.js';

@Entity('appUser')
@Unique(['userEmail'])
export class User {
  @PrimaryGeneratedColumn()
  userId: number;

  @Column({ type: 'varchar', length: USER_NAME_MAX })
  userName: string;

  @Column({ type: 'varchar', length: EMAIL_MAX })
  userEmail: string;

  @Column({ type: 'varchar', select: false })
  passwordHash: string;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;
}
