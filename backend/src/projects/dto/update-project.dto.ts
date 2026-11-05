import { IsOptional, IsString, IsEnum, IsNotEmpty, MaxLength } from 'class-validator';
import { ProjectStatus } from '../entities/project-status.enum.js';


export class UpdateProjectDto {

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    projectName?: string;

    @IsOptional()
    @IsString()
    @MaxLength(500, { message: 'Project description must be less than 500 characters' })
    projectDescription?: string;

    @IsOptional()
    @IsEnum(ProjectStatus)
    projectStatus?: ProjectStatus;


}