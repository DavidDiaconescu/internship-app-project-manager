import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Project } from './entities/project.entity.js';
import { ProjectController } from './controller/project.controller.js';
import { ProjectService } from './service/project.service.js';
import { ProjectRepo } from './repository/project.repository.js';
import { MemberModule } from '../members/member.module.js';

// A module groups everything about one feature.
@Module({
  imports: [TypeOrmModule.forFeature([Project]), MemberModule],
  controllers: [ProjectController],
  providers: [ProjectService, ProjectRepo],
  exports: [ProjectService],
})
export class ProjectModule {}
