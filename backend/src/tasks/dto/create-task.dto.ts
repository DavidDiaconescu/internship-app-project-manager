import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsEnum,
  IsInt,
  IsISO8601,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  Min,
} from 'class-validator';
import { TaskStatus } from '../entities/task-status.enum.js';
import { TaskPriority } from '../entities/task-priority.enum.js';
import { MAX_LABEL_IDS } from '../../common/constants/label.constants.js';
import { IsRequiredText } from '../../common/decorators/is-required-text.decorator.js';
import {
  NAME_MAX,
  DESCRIPTION_MAX,
} from '../../common/constants/text.constants.js';

export class CreateTaskDto {
  @IsRequiredText(NAME_MAX, 'Task name')
  taskName: string;

  @IsOptional()
  @IsString()
  @MaxLength(DESCRIPTION_MAX, {
    message: `Task description must be at most ${DESCRIPTION_MAX} characters`,
  })
  taskDescription?: string | null;

  @IsOptional()
  @IsEnum(TaskStatus, {
    message: 'Task status must be one of: to_do, in_progress, done',
  })
  taskStatus?: TaskStatus;

  @IsOptional()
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

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(MAX_LABEL_IDS, {
    message: `labelIds must contain at most ${MAX_LABEL_IDS} ids`,
  })
  @ArrayUnique({ message: 'labelIds must not contain duplicates' })
  @IsInt({ each: true, message: 'Each label id must be a whole number' })
  @Min(1, { each: true, message: 'Each label id must be at least 1' })
  labelIds?: number[];
}
