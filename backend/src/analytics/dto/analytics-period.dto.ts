import { IsISO8601, IsOptional, Matches } from 'class-validator';
import type { AnalyticsPeriod } from '../types/analytics.types.js';

const DATE_FORMAT = /^\d{4}-\d{2}-\d{2}$/;

export class AnalyticsPeriodDto implements AnalyticsPeriod {
  @IsOptional()
  @Matches(DATE_FORMAT, { message: 'from must be a date in YYYY-MM-DD format' })
  @IsISO8601({ strict: true }, { message: 'from must be a valid date' })
  from?: string;

  @IsOptional()
  @Matches(DATE_FORMAT, { message: 'to must be a date in YYYY-MM-DD format' })
  @IsISO8601({ strict: true }, { message: 'to must be a valid date' })
  to?: string;
}
