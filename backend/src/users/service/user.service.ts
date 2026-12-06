import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from '../entities/user.entity.js';
import { UserRepo } from '../repository/user.repository.js';
import { CreateUserData, PublicUser } from '../types/user.types.js';
import { rejectDuplicate } from '../../common/database/unique-violation.js';

const DUPLICATE_EMAIL_MESSAGE = 'An account with this email already exists';

@Injectable()
export class UserService {
  constructor(private readonly userRepo: UserRepo) {}

  async create(data: CreateUserData): Promise<PublicUser> {
    const id = await rejectDuplicate(
      () => this.userRepo.create(data),
      DUPLICATE_EMAIL_MESSAGE,
    );
    return this.findOne(id);
  }

  async findOne(id: number): Promise<PublicUser> {
    const found = await this.userRepo.findOne(id);
    if (!found) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return found;
  }

  findAllExcept(excludedIds: number[]): Promise<PublicUser[]> {
    return this.userRepo.findAllExcept(excludedIds);
  }

  async findByEmail(email: string): Promise<PublicUser> {
    const found = await this.userRepo.findByEmail(email);
    if (!found) {
      throw new NotFoundException(`User with email ${email} not found`);
    }
    return found;
  }

  findByEmailWithPassword(email: string): Promise<User | null> {
    return this.userRepo.findByEmailWithPassword(email);
  }
}
