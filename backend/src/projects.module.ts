import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Project } from './projects/entities/project.entity.js';
import { ProjectController } from './projects/controller/project.controller.js';
import { ProjectService } from './projects/service/project.service.js';
import { ProjectRepo } from './projects/repository/project.repository.js';

// A module groups everything about one feature.
@Module({
    imports: [TypeOrmModule.forFeature([Project])],
    controllers: [ProjectController],
    providers: [ProjectService, ProjectRepo],
})
export class ProjectModule {}
