import {
  IsNotEmpty,
  IsString,
  IsOptional,
  MaxLength,
  IsEnum,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { ProjectStatus } from '../entities/project-status.enum.js';

export class CreateProjectDto {
  //trim runs before validation, so "   " becomes "" and is rejected by @IsNotEmpty()
  //only strings are trimmed; anything else is left as it is and rejected by @IsString()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(100, { message: 'Project name must be less than 100 characters' })
  projectName: string;

  @IsOptional()
  @IsString()
  @MaxLength(500, {
    message: 'Project description must be less than 500 characters',
  })
  projectDescription?: string;

  @IsOptional()
  @IsEnum(ProjectStatus, {
    message: 'Project status must be one of: active, archived, completed',
  })
  projectStatus?: ProjectStatus;
}
