import {
  IsEnum,
  IsISO8601,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  ValidateIf,
} from 'class-validator';
import { TaskStatus } from '../entities/task-status.enum.js';
import { TaskPriority } from '../entities/task-priority.enum.js';
import { IsRequiredText } from '../../common/decorators/is-required-text.decorator.js';
import {
  NAME_MAX,
  DESCRIPTION_MAX,
} from '../../common/constants/text.constants.js';

export class UpdateTaskDto {
  @ValidateIf((_, value) => value !== undefined)
  @IsRequiredText(NAME_MAX, 'Task name')
  taskName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(DESCRIPTION_MAX, {
    message: `Task description must be at most ${DESCRIPTION_MAX} characters`,
  })
  taskDescription?: string | null;

  @ValidateIf((_, value) => value !== undefined)
  @IsEnum(TaskStatus, {
    message: 'Task status must be one of: to_do, in_progress, done',
  })
  taskStatus?: TaskStatus;

  @ValidateIf((_, value) => value !== undefined)
  @IsEnum(TaskPriority, {
    message: 'Task priority must be one of: low, medium, high',
  })
  taskPriority?: TaskPriority;

  @IsOptional()
  @IsISO8601(
    { strict: true },
    { message: 'Task due date must be a valid date' },
  )
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'Task due date must be in YYYY-MM-DD format',
  })
  taskDueDate?: string | null;
}
