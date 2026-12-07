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
import { ProjectStatus } from '../entities/project-status.enum.js';
import {
  MAX_LIMIT,
  MIN_LIMIT,
  MIN_PAGE,
} from '../../common/constants/pagination.constants.js';
import { SORT_ORDERS } from '../../common/constants/sort-order.constants.js';
import type { SortOrder } from '../../common/types/sort-order.types.js';
import type {
  FindProjectsOptions,
  ProjectSortField,
} from '../types/project-query.types.js';
import { Trim } from '../../common/decorators/trim.decorator.js';
import { SEARCH_MAX } from '../../common/constants/text.constants.js';

export const PROJECT_SORT_FIELDS: readonly ProjectSortField[] = [
  'projectName',
  'createdAt',
];

// "asc" / "Desc" are accepted too, they become "ASC" / "DESC" before validation
const toUpperCaseIfString = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.toUpperCase() : value;

export class ProjectsQueryDto implements FindProjectsOptions {
  @IsOptional()
  @Trim()
  @IsString()
  @MaxLength(SEARCH_MAX, {
    message: `Search must be at most ${SEARCH_MAX} characters`,
  })
  search?: string;

  @IsOptional()
  @IsEnum(ProjectStatus, {
    message: 'Status must be one of: active, completed, archived',
  })
  status?: ProjectStatus;

  @IsOptional()
  @IsIn(PROJECT_SORT_FIELDS, {
    message: 'sortBy must be one of: projectName, createdAt',
  })
  sortBy?: ProjectSortField;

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
