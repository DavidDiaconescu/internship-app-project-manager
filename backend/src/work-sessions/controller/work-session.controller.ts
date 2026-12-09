import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { WorkSessionService } from '../service/work-session.service.js';
import { StopSessionDto } from '../dto/stop-session.dto.js';
import type {
  ActiveSessionResponse,
  WorkSessionResponse,
} from '../types/work-session.types.js';
import { CurrentUserId } from '../../auth/decorators/current-user-id.decorator.js';

@Controller()
export class WorkSessionController {
  constructor(private readonly workSessionService: WorkSessionService) {}

  // example: POST /tasks/12/sessions/start
  @Post('tasks/:taskId/sessions/start')
  start(
    @Param('taskId', ParseIntPipe) taskId: number,
    @CurrentUserId() currentUserId: number,
  ): Promise<WorkSessionResponse> {
    return this.workSessionService.start(taskId, currentUserId);
  }

  // example: PATCH /sessions/7/stop
  @Patch('sessions/:sessionId/stop')
  stop(
    @Param('sessionId', ParseIntPipe) sessionId: number,
    @Body() stopSessionDto: StopSessionDto,
    @CurrentUserId() currentUserId: number,
  ): Promise<WorkSessionResponse> {
    return this.workSessionService.stop(
      sessionId,
      stopSessionDto,
      currentUserId,
    );
  }

  // example: GET /tasks/12/sessions
  @Get('tasks/:taskId/sessions')
  findAllByTask(
    @Param('taskId', ParseIntPipe) taskId: number,
    @CurrentUserId() currentUserId: number,
  ): Promise<WorkSessionResponse[]> {
    return this.workSessionService.findAllByTask(taskId, currentUserId);
  }

  // example: GET /sessions/active
  @Get('sessions/active')
  findActive(
    @CurrentUserId() currentUserId: number,
  ): Promise<ActiveSessionResponse> {
    return this.workSessionService.findActive(currentUserId);
  }
}
