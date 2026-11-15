import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module.js';
import { ProjectModule } from './projects/project.module.js';

@Module({
  imports: [
    // TypeOrmModule.forRoot with the options from data-source.ts
    DatabaseModule,
    // ProjectController, ProjectService and ProjectRepo
    ProjectModule,
  ],
})
export class AppModule {}
