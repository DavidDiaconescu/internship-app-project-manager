import { Transform, Type } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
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
import { MAX_LABEL_IDS } from '../../common/constants/label.constants.js';
import type { SortOrder } from '../../common/types/sort-order.types.js';
import type {
  FindTasksOptions,
  TaskSortField,
} from '../types/task-query.types.js';
import { Trim } from '../../common/decorators/trim.decorator.js';
import { SEARCH_MAX } from '../../common/constants/text.constants.js';

export const TASK_SORT_FIELDS: readonly TaskSortField[] = [
  'taskName',
  'createdAt',
];

const toUpperCaseIfString = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.toUpperCase() : value;

const toNumberArray = ({ value }: { value: unknown }) =>
  (Array.isArray(value) ? value : [value])
    .flatMap((item: unknown) =>
      typeof item === 'string' ? item.split(',') : [item],
    )
    .map((item: unknown) =>
      typeof item === 'string' && item.trim() !== '' ? Number(item) : item,
    );

export class TasksQueryDto implements FindTasksOptions {
  @IsOptional()
  @Trim()
  @IsString()
  @MaxLength(SEARCH_MAX, {
    message: `Search must be at most ${SEARCH_MAX} characters`,
  })
  search?: string;

  @IsOptional()
  @IsEnum(TaskStatus, {
    message: 'Status must be one of: to_do, in_progress, done',
  })
  status?: TaskStatus;

  @IsOptional()
  @Transform(toNumberArray)
  @IsArray()
  @ArrayMaxSize(MAX_LABEL_IDS, {
    message: `labelIds must contain at most ${MAX_LABEL_IDS} ids`,
  })
  @IsInt({ each: true, message: 'Each label id must be a whole number' })
  @Min(1, { each: true, message: 'Each label id must be at least 1' })
  labelIds?: number[];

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
