import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { WorkSessionRepo } from '../repository/work-session.repository.js';
import { WorkSession } from '../entities/work-session.entity.js';
import { StopSessionDto } from '../dto/stop-session.dto.js';
import type {
  ActiveSessionResponse,
  WorkSessionResponse,
} from '../types/work-session.types.js';
import { TaskService } from '../../tasks/service/task.service.js';
import { TaskStatus } from '../../tasks/entities/task-status.enum.js';
import { ProjectAccessService } from '../../members/service/project-access.service.js';
import { rejectDuplicate } from '../../common/database/unique-violation.js';
import { durationMinutes } from '../../common/dates/app-dates.js';

const ACTIVE_SESSION_EXISTS_MESSAGE =
  'You already have a running work session. Stop it before starting a new one';

@Injectable()
export class WorkSessionService {
  constructor(
    private readonly workSessionRepo: WorkSessionRepo,
    private readonly taskService: TaskService,
    private readonly projectAccess: ProjectAccessService,
  ) {}

  async start(taskId: number, userId: number): Promise<WorkSessionResponse> {
    const { resource: task, project } = await this.taskService.findWithAccess(
      taskId,
      userId,
    );
    this.projectAccess.assertActive(project, 'Work sessions');
    if (task.taskStatus === TaskStatus.DONE) {
      throw new BadRequestException('Work cannot be started on a done task');
    }

    const id = await rejectDuplicate(
      () => this.workSessionRepo.create(taskId, userId),
      ACTIVE_SESSION_EXISTS_MESSAGE,
    );
    return toSessionResponse(await this.findOne(id));
  }

  async stop(
    id: number,
    dto: StopSessionDto,
    userId: number,
  ): Promise<WorkSessionResponse> {
    const session = await this.findOne(id);
    if (session.userId !== userId) {
      await this.projectAccess.requireResourceAccess(
        session.task,
        userId,
        `Work session with id ${id} not found`,
      );
      throw new ForbiddenException('You can only stop your own work session');
    }
    if (session.endedAt !== null) {
      throw new BadRequestException('This work session is already stopped');
    }

    await this.workSessionRepo.stop(id, new Date(), dto.note || null);
    return toSessionResponse(await this.findOne(id));
  }

  async findAllByTask(
    taskId: number,
    userId: number,
  ): Promise<WorkSessionResponse[]> {
    await this.taskService.findWithAccess(taskId, userId);
    const sessions = await this.workSessionRepo.findAllByTask(taskId);
    return sessions.map(toSessionResponse);
  }

  async findActive(userId: number): Promise<ActiveSessionResponse> {
    const session = await this.workSessionRepo.findActiveByUser(userId);
    if (!session) {
      return { activeSession: null };
    }
    return {
      activeSession: {
        ...toSessionResponse(session),
        taskName: session.task.taskName,
        projectId: session.task.projectId,
      },
    };
  }

  private async findOne(id: number): Promise<WorkSession> {
    const session = await this.workSessionRepo.findOne(id);
    if (!session) {
      throw new NotFoundException(`Work session with id ${id} not found`);
    }
    return session;
  }
}

function toSessionResponse(session: WorkSession): WorkSessionResponse {
  const minutes = durationMinutes(session.startedAt, session.endedAt);
  return {
    sessionId: session.sessionId,
    taskId: session.taskId,
    user: { userId: session.user.userId, userName: session.user.userName },
    startedAt: session.startedAt,
    endedAt: session.endedAt,
    durationMinutes: minutes === null ? null : Math.round(minutes),
    note: session.note,
  };
}
