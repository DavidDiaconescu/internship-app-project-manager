import { Transform, Type } from 'class-transformer';
import {
  IsEnum,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { TaskStatus } from '../entities/task-status.enum.js';
import {
  MAX_LIMIT,
  MIN_LIMIT,
  MIN_PAGE,
} from '../../common/constants/pagination.constants.js';
import { SORT_ORDERS } from '../../common/constants/sort-order.constants.js';
import type { SortOrder } from '../../common/types/sort-order.types.js';
import type {
  FindTasksOptions,
  TaskSortField,
} from '../types/task-query.types.js';

export const TASK_SORT_FIELDS: readonly TaskSortField[] = [
  'taskName',
  'createdAt',
];

const trimIfString = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

const toUpperCaseIfString = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.toUpperCase() : value;

export class TasksQueryDto implements FindTasksOptions {
  @IsOptional()
  @Transform(trimIfString)
  @IsString()
  @MaxLength(100, { message: 'Search must be at most 100 characters' })
  search?: string;

  @IsOptional()
  @IsEnum(TaskStatus, {
    message: 'Status must be one of: to_do, in_progress, done',
  })
  status?: TaskStatus;

  @IsOptional()
  @IsIn(TASK_SORT_FIELDS, {
    message: 'sortBy must be one of: taskName, createdAt',
  })
  sortBy?: TaskSortField;

  @IsOptional()
  @Transform(toUpperCaseIfString)
  @IsIn(SORT_ORDERS, { message: 'sortOrder must be asc or desc' })
  sortOrder?: SortOrder;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'page must be a whole number' })
  @Min(MIN_PAGE, { message: `page must be at least ${MIN_PAGE}` })
  page?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'limit must be a whole number' })
  @Min(MIN_LIMIT, { message: `limit must be at least ${MIN_LIMIT}` })
  @Max(MAX_LIMIT, { message: `limit must be at most ${MAX_LIMIT}` })
  limit?: number;
}
