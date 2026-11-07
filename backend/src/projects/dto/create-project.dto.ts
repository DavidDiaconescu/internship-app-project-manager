import { IsNotEmpty, IsString, IsOptional, MaxLength, IsEnum } from 'class-validator';
import { ProjectStatus } from '../entities/project-status.enum.js';


export class CreateProjectDto {

    @IsString()
    @IsNotEmpty()
    @MaxLength(100, { message: 'Project name must be less than 100 characters' })
    projectName: string;


    @IsOptional()
    @IsString()
    @MaxLength(500, { message: 'Project description must be less than 500 characters' })
    projectDescription?: string;


    @IsEnum(ProjectStatus, { message: 'Invalid project status' })
    @IsOptional()
    projectStatus: ProjectStatus;



}
