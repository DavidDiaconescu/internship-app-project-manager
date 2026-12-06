import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Not, Repository } from 'typeorm';
import { User } from '../entities/user.entity.js';
import { CreateUserData, PublicUser } from '../types/user.types.js';

@Injectable()
export class UserRepo {
  constructor(
    @InjectRepository(User)
    private readonly repository: Repository<User>,
  ) {}

  async create(data: CreateUserData): Promise<number> {
    const user = await this.repository.save(this.repository.create(data));
    return user.userId;
  }

  findOne(id: number): Promise<PublicUser | null> {
    return this.repository.findOneBy({ userId: id });
  }

  findAllExcept(excludedIds: number[]): Promise<PublicUser[]> {
    return this.repository.find({
      where: { userId: Not(In(excludedIds)) },
      order: { userName: 'ASC', userId: 'ASC' },
    });
  }

  findByEmail(email: string): Promise<PublicUser | null> {
    return this.repository.findOneBy({ userEmail: email });
  }

  findByEmailWithPassword(email: string): Promise<User | null> {
    return this.repository
      .createQueryBuilder('user')
      .addSelect('user.passwordHash')
      .where({ userEmail: email })
      .getOne();
  }
}
