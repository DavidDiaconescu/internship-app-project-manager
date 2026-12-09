import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task } from './entities/task.entity.js';
import { TaskStatusChange } from './entities/task-status-change.entity.js';
import { TaskController } from './controller/task.controller.js';
import { TaskService } from './service/task.service.js';
import { TaskRepo } from './repository/task.repository.js';
import { MemberModule } from '../members/member.module.js';
import { LabelModule } from '../labels/label.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Task, TaskStatusChange]),
    LabelModule,
    MemberModule,
  ],
  controllers: [TaskController],
  providers: [TaskService, TaskRepo],
  exports: [TaskService],
})
export class TaskModule {}
