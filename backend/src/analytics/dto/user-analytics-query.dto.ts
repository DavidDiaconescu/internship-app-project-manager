import { Type } from 'class-transformer';
import { IsInt, IsOptional, Min } from 'class-validator';
import { AnalyticsPeriodDto } from './analytics-period.dto.js';

export class UserAnalyticsQueryDto extends AnalyticsPeriodDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'projectId must be a whole number' })
  @Min(1, { message: 'projectId must be at least 1' })
  projectId?: number;
}
