import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { AnalyticsService } from '../service/analytics.service.js';
import { AnalyticsPeriodDto } from '../dto/analytics-period.dto.js';
import { UserAnalyticsQueryDto } from '../dto/user-analytics-query.dto.js';
import type {
  ProjectAnalytics,
  UserAnalytics,
} from '../types/analytics.types.js';
import { CurrentUserId } from '../../auth/decorators/current-user-id.decorator.js';

@Controller()
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  // example: GET /analytics/me?projectId=5&from=2026-11-01&to=2026-11-30
  @Get('analytics/me')
  getMine(
    @Query() { projectId, from, to }: UserAnalyticsQueryDto,
    @CurrentUserId() currentUserId: number,
  ): Promise<UserAnalytics> {
    return this.analyticsService.getUserAnalytics(
      currentUserId,
      { from, to },
      projectId,
    );
  }

  // example: GET /projects/5/analytics?from=2026-11-01&to=2026-11-30
  @Get('projects/:projectId/analytics')
  getForProject(
    @Param('projectId', ParseIntPipe) projectId: number,
    @Query() { from, to }: AnalyticsPeriodDto,
    @CurrentUserId() currentUserId: number,
  ): Promise<ProjectAnalytics> {
    return this.analyticsService.getProjectAnalytics(projectId, currentUserId, {
      from,
      to,
    });
  }
}
