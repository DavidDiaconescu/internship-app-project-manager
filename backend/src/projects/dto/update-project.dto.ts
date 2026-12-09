import {
  IsOptional,
  IsString,
  IsEnum,
  MaxLength,
  ValidateIf,
} from 'class-validator';
import { ProjectStatus } from '../entities/project-status.enum.js';
import { IsRequiredText } from '../../common/decorators/is-required-text.decorator.js';
import {
  NAME_MAX,
  DESCRIPTION_MAX,
} from '../../common/constants/text.constants.js';

export class UpdateProjectDto {
  //same trim as in the create DTO, so "   " becomes "" and is rejected by @IsRequiredText()
  @ValidateIf((_, value) => value !== undefined)
  @IsRequiredText(NAME_MAX, 'Project name')
  projectName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(DESCRIPTION_MAX, {
    message: `Project description must be at most ${DESCRIPTION_MAX} characters`,
  })
  projectDescription?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsEnum(ProjectStatus, {
    message: 'Project status must be one of: active, archived, completed',
  })
  projectStatus?: ProjectStatus;
}
