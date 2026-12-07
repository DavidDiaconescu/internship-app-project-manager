import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WorkSession } from './entities/work-session.entity.js';
import { WorkSessionRepo } from './repository/work-session.repository.js';
import { WorkSessionService } from './service/work-session.service.js';
import { WorkSessionController } from './controller/work-session.controller.js';
import { TaskModule } from '../tasks/task.module.js';
import { MemberModule } from '../members/member.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([WorkSession]), TaskModule, MemberModule],
  controllers: [WorkSessionController],
  providers: [WorkSessionService, WorkSessionRepo],
})
export class WorkSessionModule {}
