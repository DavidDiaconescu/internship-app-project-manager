import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectMember } from './entities/project-member.entity.js';
import { MemberRepo } from './repository/member.repository.js';
import { ProjectAccessService } from './service/project-access.service.js';
import { MemberService } from './service/member.service.js';
import { MemberController } from './controller/member.controller.js';
import { UserModule } from '../users/user.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([ProjectMember]), UserModule],
  controllers: [MemberController],
  providers: [MemberRepo, ProjectAccessService, MemberService],
  exports: [ProjectAccessService, MemberService],
})
export class MemberModule {}
