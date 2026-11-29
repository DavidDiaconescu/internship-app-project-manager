import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity.js';
import { UserService } from './service/user.service.js';
import { UserRepo } from './repository/user.repository.js';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [UserService, UserRepo],
  exports: [UserService],
})
export class UserModule {}
