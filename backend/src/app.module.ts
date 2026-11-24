import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module.js';
import { ProjectModule } from './projects/project.module.js';
import { TaskModule } from './tasks/task.module.js';
import { LabelModule } from './labels/label.module.js';

@Module({
  imports: [
    // TypeOrmModule.forRoot with the options from data-source.ts
    DatabaseModule,
    // ProjectController, ProjectService and ProjectRepo
    ProjectModule,
    // TaskController, TaskService and TaskRepo
    TaskModule,
    // LabelController, LabelService and LabelRepo
    LabelModule,
  ],
})
export class AppModule {}
