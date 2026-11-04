import { IsNotEmpty, IsString, IsOptional, MaxLength, IsEnum } from 'class-validator';
import {projectStatus} from '../enums/project-status.enum';


export class CreateProjectDto {

    @IsString()
    @IsNotEmpty()
    @MaxLength(100, { message: 'Project name must be less than 100 characters' })
    projectName: string;


    @IsString()
    @MaxLength(500, { message: 'Project description must be less than 500 characters' })
    projectDescription: string;

    
    @IsEnum(projectStatus, { message: 'Invalid project status' })
    projectStatus: string;



}
