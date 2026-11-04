import { IsOptional, IsString, IsEnum, IsNotEmpty } from 'class-validator';
import { ProjectStatus } from '../entities/project.entity';


export class UpdateProjectDto {

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    projectName?: string;

    @IsOptional()
    @IsString()
    projectDescription?: string;

    @IsOptional()
    @IsEnum(ProjectStatus)
    projectStatus?: ProjectStatus;


}