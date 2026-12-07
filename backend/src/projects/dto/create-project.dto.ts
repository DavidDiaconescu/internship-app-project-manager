import { IsString, IsOptional, MaxLength, IsEnum } from 'class-validator';
import { ProjectStatus } from '../entities/project-status.enum.js';
import { IsRequiredText } from '../../common/decorators/is-required-text.decorator.js';
import {
  NAME_MAX,
  DESCRIPTION_MAX,
} from '../../common/constants/text.constants.js';

export class CreateProjectDto {
  //trim runs before validation, so "   " becomes "" and is rejected by @IsRequiredText()
  //only strings are trimmed; anything else is left as it is and rejected by @IsString()
  @IsRequiredText(NAME_MAX, 'Project name')
  projectName: string;

  @IsOptional()
  @IsString()
  @MaxLength(DESCRIPTION_MAX, {
    message: `Project description must be at most ${DESCRIPTION_MAX} characters`,
  })
  projectDescription?: string;

  @IsOptional()
  @IsEnum(ProjectStatus, {
    message: 'Project status must be one of: active, archived, completed',
  })
  projectStatus?: ProjectStatus;
}
