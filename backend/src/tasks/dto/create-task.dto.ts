import {
  IsEnum,
  IsISO8601,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { TaskStatus } from '../entities/task-status.enum.js';
import { TaskPriority } from '../entities/task-priority.enum.js';

export class CreateTaskDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty()
  @MaxLength(100, { message: 'Task name must be less than 100 characters' })
  taskName: string;

  @IsOptional()
  @IsString()
  @MaxLength(500, {
    message: 'Task description must be less than 500 characters',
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
}
