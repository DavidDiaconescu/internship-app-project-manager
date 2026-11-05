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
import type {
    FindProjectsOptions,
    ProjectSortField,
    SortOrder,
} from '../repository/project.repository.js';

export const PROJECT_SORT_FIELDS: readonly ProjectSortField[] = [
    'projectName',
    'createdAt',
];

export const SORT_ORDERS: readonly SortOrder[] = ['ASC', 'DESC'];

const trimIfString = ({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value;

export class ProjectsQueryDto implements FindProjectsOptions {
    @IsOptional()
    @Transform(trimIfString)
    @IsString()
    @MaxLength(100, { message: 'Search must be at most 100 characters' })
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
    @Transform(({ value }: { value: unknown }) =>
        typeof value === 'string' ? value.toUpperCase() : value,
    )
    @IsIn(SORT_ORDERS, { message: 'sortOrder must be asc or desc' })
    sortOrder?: SortOrder;

    @IsOptional()
    @Type(() => Number)
    @IsInt({ message: 'page must be a whole number' })
    @Min(1, { message: 'page must be at least 1' })
    page?: number;

    @IsOptional()
    @Type(() => Number)
    @IsInt({ message: 'limit must be a whole number' })
    @Min(1, { message: 'limit must be at least 1' })
    @Max(100, { message: 'limit must be at most 100' })
    limit?: number;
}
