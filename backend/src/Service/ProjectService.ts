import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from '../Entity/Project';
import { CreateProjectDto } from '../Dto/CreateProjectDto';
import { UpdateProjectDto } from '../Dto/UpdateProjectDto';
import {ProjectRepo} from '../Repository/ProjectRepo';

@Injectable()
export class ProjectService {

   
   
   
    constructor(private readonly projectRepo: ProjectRepo) {}

    create(dto: CreateProjectDto): Promise<Project> 
    {
        return this.projectRepo.create(dto);
}










}