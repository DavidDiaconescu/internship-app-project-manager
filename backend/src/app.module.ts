import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module.js';
import { ProjectModule } from './projects/project.module.js';
import { TaskModule } from './tasks/task.module.js';

@Module({
  imports: [
    // TypeOrmModule.forRoot with the options from data-source.ts
    DatabaseModule,
    // ProjectController, ProjectService and ProjectRepo
    ProjectModule,
    // TaskController, TaskService and TaskRepo
    TaskModule,
  ],
})
export class AppModule {}
