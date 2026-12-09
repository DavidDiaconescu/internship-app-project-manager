import { BadRequestException, Injectable } from '@nestjs/common';
import { AnalyticsRepo } from '../repository/analytics.repository.js';
import { ProjectAccessService } from '../../members/service/project-access.service.js';
import { MemberService } from '../../members/service/member.service.js';
import { Task } from '../../tasks/entities/task.entity.js';
import { TaskStatus } from '../../tasks/entities/task-status.enum.js';
import { TaskPriority } from '../../tasks/entities/task-priority.enum.js';
import { TaskStatusChange } from '../../tasks/entities/task-status-change.entity.js';
import {
  BUG_LABEL_NAME,
  MAX_ANALYTICS_DATE,
  MAX_ANALYTICS_PERIOD_DAYS,
  MIN_ANALYTICS_DATE,
} from '../../common/constants/analytics.constants.js';
import {
  daysBetween,
  durationMinutes,
  minutesBetween,
  toAppDate,
} from '../../common/dates/app-dates.js';
import {
  average,
  countPerWeek,
  divide,
  isInPeriod,
  onlyNumbers,
  percent,
  startedInPeriod,
  sumMinutes,
  toSearchRange,
} from './metrics.js';
import type {
  AnalyticsPeriod,
  ProjectAnalytics,
  UserAnalytics,
} from '../types/analytics.types.js';

@Injectable()
export class AnalyticsService {
  constructor(
    private readonly analyticsRepo: AnalyticsRepo,
    private readonly projectAccess: ProjectAccessService,
    private readonly memberService: MemberService,
  ) {}

  async getUserAnalytics(
    userId: number,
    period: AnalyticsPeriod,
    projectId?: number,
  ): Promise<UserAnalytics> {
    assertValidPeriod(period);
    if (projectId !== undefined) {
      await this.projectAccess.getRole(projectId, userId);
    }
    const projectIds =
      projectId !== undefined
        ? [projectId]
        : await this.memberService.findProjectIds(userId);

    const [tasks, sessions, doneChanges, workedTaskIds, movedTaskIds] =
      await Promise.all([
        this.analyticsRepo.findTasks(projectIds),
        this.analyticsRepo.findFinishedSessions(
          projectIds,
          toSearchRange(period),
          userId,
        ),
        this.analyticsRepo.findDoneChanges(projectIds),
        this.analyticsRepo.findWorkedTaskIds(userId, projectIds),
        this.analyticsRepo.findTaskIdsMovedBy(userId, projectIds),
      ]);

    const periodSessions = startedInPeriod(sessions, period);
    const workedMinutes = sumMinutes(periodSessions);
    const myTaskIds = new Set([...workedTaskIds, ...movedTaskIds]);
    const myTasks = tasks.filter((task) => myTaskIds.has(task.taskId));
    const completedBy = getCompleters(doneChanges);
    const completed = completedInPeriod(tasks, period).filter(
      (task) => completedBy.get(task.taskId) === userId,
    );

    return {
      period,
      projectId: projectId ?? null,
      averageMinutesPerTask: divide(
        workedMinutes,
        countDistinct(periodSessions.map((session) => session.taskId)),
      ),
      averageMinutesPerProject: divide(
        workedMinutes,
        countDistinct(periodSessions.map((session) => session.task.projectId)),
      ),
      averageCycleTimeMinutes: averageDuration(completed, 'startedAt'),
      throughputPerWeek: countPerWeek(completionDates(completed), period),
      workInProgress: myTasks.filter(
        (task) => task.taskStatus === TaskStatus.IN_PROGRESS,
      ).length,
      onTimeDeliveryRate: onTimeRate(completed),
      overdueTasks: countOverdue(myTasks),
      timeByPriority: Object.values(TaskPriority).map((priority) => {
        const minutes = sumMinutes(
          periodSessions.filter(
            (session) => session.task.taskPriority === priority,
          ),
        );
        return {
          priority,
          minutes: Math.round(minutes),
          percent: percent(minutes, workedMinutes) ?? 0,
        };
      }),
    };
  }

  async getProjectAnalytics(
    projectId: number,
    userId: number,
    period: AnalyticsPeriod,
  ): Promise<ProjectAnalytics> {
    assertValidPeriod(period);
    const members = await this.memberService.findAll(projectId, userId);

    const [tasks, sessions, doneChanges] = await Promise.all([
      this.analyticsRepo.findTasks([projectId]),
      this.analyticsRepo.findFinishedSessions(
        [projectId],
        toSearchRange(period),
      ),
      this.analyticsRepo.findDoneChanges([projectId]),
    ]);

    const periodSessions = startedInPeriod(sessions, period);
    const completed = completedInPeriod(tasks, period);
    const completedBy = getCompleters(doneChanges);
    const doneTasks = tasks.filter(
      (task) => task.taskStatus === TaskStatus.DONE,
    ).length;

    return {
      period,
      projectId,
      totalTasks: tasks.length,
      doneTasks,
      progressPercent: percent(doneTasks, tasks.length),
      averageMinutesPerTask: divide(
        sumMinutes(periodSessions),
        countDistinct(periodSessions.map((session) => session.taskId)),
      ),
      averageLeadTimeMinutes: averageDuration(completed, 'createdAt'),
      averageCycleTimeMinutes: averageDuration(completed, 'startedAt'),
      throughputPerWeek: countPerWeek(completionDates(completed), period),
      contributions: members
        .map((member) => ({
          userId: member.userId,
          userName: member.userName,
          workedMinutes: Math.round(
            sumMinutes(
              periodSessions.filter(
                (session) => session.userId === member.userId,
              ),
            ),
          ),
          completedTasks: completed.filter(
            (task) => completedBy.get(task.taskId) === member.userId,
          ).length,
        }))
        .sort((a, b) => b.workedMinutes - a.workedMinutes),
      workItemAge: getWorkItemAge(tasks),
      bugRatioPercent: percent(
        tasks.filter((task) =>
          task.labels.some(
            (label) => label.labelName.toLowerCase() === BUG_LABEL_NAME,
          ),
        ).length,
        tasks.length,
      ),
    };
  }
}

function assertValidPeriod({ from, to }: AnalyticsPeriod): void {
  for (const date of [from, to]) {
    if (date && (date < MIN_ANALYTICS_DATE || date > MAX_ANALYTICS_DATE)) {
      throw new BadRequestException(
        `Dates must be between ${MIN_ANALYTICS_DATE} and ${MAX_ANALYTICS_DATE}`,
      );
    }
  }
  if (from && to && from > to) {
    throw new BadRequestException('from must be on or before to');
  }
  if (from && to && daysBetween(from, to) > MAX_ANALYTICS_PERIOD_DAYS) {
    throw new BadRequestException(
      `The period must be at most ${MAX_ANALYTICS_PERIOD_DAYS} days`,
    );
  }
}

function countDistinct(values: number[]): number {
  return new Set(values).size;
}

function completedInPeriod(tasks: Task[], period: AnalyticsPeriod): Task[] {
  return tasks.filter(
    (task) => task.completedAt !== null && isInPeriod(task.completedAt, period),
  );
}

function completionDates(tasks: Task[]): Date[] {
  return onlyDates(tasks.map((task) => task.completedAt));
}

function onlyDates(values: (Date | null)[]): Date[] {
  return values.filter((value): value is Date => value !== null);
}

function averageDuration(
  tasks: Task[],
  from: 'createdAt' | 'startedAt',
): number | null {
  return average(
    onlyNumbers(
      tasks.map((task) => durationMinutes(task[from], task.completedAt)),
    ),
  );
}

function onTimeRate(completed: Task[]): number | null {
  const withDueDate = completed.filter((task) => task.taskDueDate !== null);
  const onTime = withDueDate.filter(
    (task) =>
      task.completedAt !== null &&
      task.taskDueDate !== null &&
      toAppDate(task.completedAt) <= task.taskDueDate,
  );
  return percent(onTime.length, withDueDate.length);
}

function countOverdue(tasks: Task[]): number {
  const today = toAppDate(new Date());
  return tasks.filter(
    (task) =>
      task.taskStatus !== TaskStatus.DONE &&
      task.taskDueDate !== null &&
      task.taskDueDate < today,
  ).length;
}

type StartedTask = Task & { startedAt: Date };

function getWorkItemAge(tasks: Task[]): ProjectAnalytics['workItemAge'] {
  const now = new Date();
  return tasks
    .filter(
      (task): task is StartedTask =>
        task.taskStatus === TaskStatus.IN_PROGRESS && task.startedAt !== null,
    )
    .map((task) => ({
      taskId: task.taskId,
      taskName: task.taskName,
      ageMinutes: Math.round(minutesBetween(task.startedAt, now)),
    }))
    .sort((a, b) => b.ageMinutes - a.ageMinutes);
}

function getCompleters(
  doneChanges: TaskStatusChange[],
): Map<number, number | null> {
  const completedBy = new Map<number, number | null>();
  for (const change of doneChanges) {
    completedBy.set(change.taskId, change.userId);
  }
  return completedBy;
}
