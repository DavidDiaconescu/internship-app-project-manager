import { IsOptional, IsString, IsEnum, IsNotEmpty, MaxLength, ValidateIf} from 'class-validator';
import { ProjectStatus } from '../entities/project-status.enum.js';


export class UpdateProjectDto {

    @ValidateIf((_, value) => value !== undefined)
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    projectName?: string;

    @IsOptional()
    @IsString()
    @MaxLength(500, { message: 'Project description must be less than 500 characters' })
    projectDescription?: string;

    @ValidateIf((_, value) => value !== undefined)
    @IsEnum(ProjectStatus)
    projectStatus?: ProjectStatus;


}