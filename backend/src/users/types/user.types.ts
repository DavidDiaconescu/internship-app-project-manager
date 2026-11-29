import { User } from '../entities/user.entity.js';

export type PublicUser = Omit<User, 'passwordHash'>;

export type CreateUserData = Pick<
  User,
  'userName' | 'userEmail' | 'passwordHash'
>;
