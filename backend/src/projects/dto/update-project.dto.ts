import {
  IsOptional,
  IsString,
  IsEnum,
  IsNotEmpty,
  MaxLength,
  ValidateIf,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { ProjectStatus } from '../entities/project-status.enum.js';

export class UpdateProjectDto {
  //same trim as in the create DTO, so "   " becomes "" and is rejected by @IsNotEmpty()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @IsNotEmpty()
  @MaxLength(100, { message: 'Project name must be less than 100 characters' })
  projectName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500, {
    message: 'Project description must be less than 500 characters',
  })
  projectDescription?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsEnum(ProjectStatus, {
    message: 'Project status must be one of: active, archived, completed',
  })
  projectStatus?: ProjectStatus;
}
