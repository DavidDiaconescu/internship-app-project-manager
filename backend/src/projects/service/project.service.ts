import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from '../entities/project.entity.js';
import { CreateProjectDto } from '../dto/create-project.dto.js';
import { UpdateProjectDto } from '../dto/update-project.dto.js';
import {ProjectRepo} from '../repository/project.repository.js';

@Injectable()
export class ProjectService {

   
   
   
    constructor(private readonly projectRepo: ProjectRepo) {}

    create(dto: CreateProjectDto): Promise<Project> 
    {
        return this.projectRepo.create(dto);
}










}