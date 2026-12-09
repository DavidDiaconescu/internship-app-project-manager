import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalyticsRepo } from './repository/analytics.repository.js';
import { AnalyticsService } from './service/analytics.service.js';
import { AnalyticsController } from './controller/analytics.controller.js';
import { Task } from '../tasks/entities/task.entity.js';
import { TaskStatusChange } from '../tasks/entities/task-status-change.entity.js';
import { WorkSession } from '../work-sessions/entities/work-session.entity.js';
import { MemberModule } from '../members/member.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Task, TaskStatusChange, WorkSession]),
    MemberModule,
  ],
  controllers: [AnalyticsController],
  providers: [AnalyticsService, AnalyticsRepo],
})
export class AnalyticsModule {}
