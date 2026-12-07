import bcrypt from 'bcrypt';
import { In, Like } from 'typeorm';
import dataSource from '../data-source.js';
import { BCRYPT_SALT_ROUNDS } from '../../common/constants/auth.constants.js';
import { addDays, toAppDate } from '../../common/dates/app-dates.js';
import { User } from '../../users/entities/user.entity.js';
import { Project } from '../../projects/entities/project.entity.js';
import { ProjectMember } from '../../members/entities/project-member.entity.js';
import { MemberRole } from '../../members/entities/member-role.enum.js';
import { Label } from '../../labels/entities/label.entity.js';
import { Task } from '../../tasks/entities/task.entity.js';
import { TaskStatus } from '../../tasks/entities/task-status.enum.js';
import { TaskStatusChange } from '../../tasks/entities/task-status-change.entity.js';
import { WorkSession } from '../../work-sessions/entities/work-session.entity.js';
import { ProjectComment } from '../../comments/entities/project-comment.entity.js';
import {
  DEMO_EMAIL_DOMAIN,
  DEMO_PASSWORD,
  DEMO_PROJECTS,
  DEMO_USERS,
  SESSION_NOTES,
  type DemoProject,
  type DemoTask,
  type DemoUserKey,
} from './demo-data.js';

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;
const SESSION_MINUTES = [60, 90, 45, 120, 30, 150, 75, 100];
const RUNNING_SESSION = { user: 'mihai', task: 'Product page layout' } as const;

const now = new Date();
const today = toAppDate(now);

type UserIds = Record<DemoUserKey, number>;

function daysAgo(days: number, hourUtc: number): Date {
  const day = new Date(now.getTime() - days * DAY_MS);
  day.setUTCHours(hourUtc, 0, 0, 0);
  return day;
}

function emailOf(key: DemoUserKey): string {
  return `${key}${DEMO_EMAIL_DOMAIN}`;
}

async function removeOldDemoData(): Promise<void> {
  const users = await dataSource.getRepository(User).findBy({
    userEmail: Like(`%${DEMO_EMAIL_DOMAIN}`),
  });
  if (users.length === 0) return;

  const userIds = users.map((user) => user.userId);
  const ownerships = await dataSource.getRepository(ProjectMember).findBy({
    userId: In(userIds),
    memberRole: MemberRole.OWNER,
  });
  const projectIds = ownerships.map((member) => member.projectId);
  if (projectIds.length > 0) {
    await dataSource
      .getRepository(Project)
      .delete({ projectId: In(projectIds) });
  }
  await dataSource.getRepository(User).delete({ userId: In(userIds) });
}

async function createUsers(): Promise<UserIds> {
  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, BCRYPT_SALT_ROUNDS);
  const repository = dataSource.getRepository(User);
  const ids = {} as UserIds;
  for (const [key, userName] of Object.entries(DEMO_USERS)) {
    const user = await repository.save(
      repository.create({
        userName,
        userEmail: emailOf(key as DemoUserKey),
        passwordHash,
      }),
    );
    ids[key as DemoUserKey] = user.userId;
  }
  return ids;
}

function getStatusChanges(
  spec: DemoTask,
  taskId: number,
  users: UserIds,
): Partial<TaskStatusChange>[] {
  const creator = users[spec.creator];
  const changes: Partial<TaskStatusChange>[] = [
    {
      taskId,
      fromStatus: null,
      toStatus: TaskStatus.TO_DO,
      userId: creator,
      changedAt: daysAgo(spec.createdDaysAgo, 6),
    },
  ];
  let current = TaskStatus.TO_DO;

  if (spec.startedDaysAgo !== undefined) {
    changes.push({
      taskId,
      fromStatus: current,
      toStatus: TaskStatus.IN_PROGRESS,
      userId: users[spec.workers?.[0] ?? spec.creator],
      changedAt: daysAgo(spec.startedDaysAgo, 7),
    });
    current = TaskStatus.IN_PROGRESS;
  }
  if (spec.completedDaysAgo !== undefined) {
    changes.push({
      taskId,
      fromStatus: current,
      toStatus: TaskStatus.DONE,
      userId: users[spec.completer ?? spec.creator],
      changedAt: daysAgo(spec.completedDaysAgo, 16),
    });
  }
  return changes;
}

function getSessions(
  spec: DemoTask,
  taskId: number,
  taskIndex: number,
  users: UserIds,
): Partial<WorkSession>[] {
  if (spec.startedDaysAgo === undefined || !spec.workers?.length) return [];

  const firstDay = spec.startedDaysAgo;
  const lastDay = Math.min(firstDay, spec.completedDaysAgo ?? 1);
  const count = spec.workers.length * 2 + (firstDay - lastDay > 10 ? 1 : 0);

  return Array.from({ length: count }, (_, index) => {
    const day =
      firstDay -
      Math.round(((firstDay - lastDay) * index) / Math.max(1, count - 1));
    const startedAt = daysAgo(day, 7 + ((index * 2) % 7));
    const minutes =
      SESSION_MINUTES[(taskIndex + index) % SESSION_MINUTES.length];
    return {
      taskId,
      userId: users[spec.workers![index % spec.workers!.length]],
      startedAt,
      endedAt: new Date(startedAt.getTime() + minutes * 60 * 1000),
      note:
        index % 2 === 0
          ? SESSION_NOTES[(taskIndex + index) % SESSION_NOTES.length]
          : null,
    };
  });
}

async function createTask(
  spec: DemoTask,
  taskIndex: number,
  projectId: number,
  labelIds: Map<string, number>,
  users: UserIds,
): Promise<Task> {
  const task = await dataSource.getRepository(Task).save(
    dataSource.getRepository(Task).create({
      projectId,
      taskName: spec.name,
      taskDescription: spec.description ?? null,
      taskStatus: spec.status,
      taskPriority: spec.priority,
      taskDueDate:
        spec.dueInDays === undefined ? null : addDays(today, spec.dueInDays),
      createdAt: daysAgo(spec.createdDaysAgo, 6),
      startedAt:
        spec.startedDaysAgo === undefined
          ? null
          : daysAgo(spec.startedDaysAgo, 7),
      completedAt:
        spec.completedDaysAgo === undefined
          ? null
          : daysAgo(spec.completedDaysAgo, 16),
    }),
  );

  const taskLabelIds = (spec.labels ?? []).map((name) => labelIds.get(name)!);
  if (taskLabelIds.length > 0) {
    await dataSource
      .createQueryBuilder()
      .relation(Task, 'labels')
      .of(task.taskId)
      .add(taskLabelIds);
  }
  await dataSource
    .getRepository(TaskStatusChange)
    .save(getStatusChanges(spec, task.taskId, users));
  await dataSource
    .getRepository(WorkSession)
    .save(getSessions(spec, task.taskId, taskIndex, users));
  return task;
}

async function createProject(
  spec: DemoProject,
  users: UserIds,
): Promise<Map<string, Task>> {
  const project = await dataSource.getRepository(Project).save(
    dataSource.getRepository(Project).create({
      projectName: spec.name,
      projectDescription: spec.description ?? null,
      projectStatus: spec.status,
      createdAt: daysAgo(spec.createdDaysAgo, 6),
    }),
  );
  const { projectId } = project;

  await dataSource.getRepository(ProjectMember).save([
    { projectId, userId: users[spec.owner], memberRole: MemberRole.OWNER },
    ...spec.members.map((key) => ({
      projectId,
      userId: users[key],
      memberRole: MemberRole.MEMBER,
    })),
  ]);

  const labels = await dataSource.getRepository(Label).save(
    spec.labels.map((label) => ({
      projectId,
      labelName: label.name,
      labelColor: label.color,
    })),
  );
  const labelIds = new Map(
    labels.map((label) => [label.labelName, label.labelId]),
  );

  const tasks = new Map<string, Task>();
  for (const [index, taskSpec] of spec.tasks.entries()) {
    tasks.set(
      taskSpec.name,
      await createTask(taskSpec, index, projectId, labelIds, users),
    );
  }

  await dataSource.getRepository(ProjectComment).save(
    spec.comments.map((comment) => ({
      projectId,
      commentContent: comment.content,
      authorId: users[comment.author],
      createdAt: daysAgo(comment.daysAgo, 9),
      editedAt:
        comment.editedDaysAgo === undefined
          ? null
          : daysAgo(comment.editedDaysAgo, 10),
      resolvedById: comment.resolvedBy ? users[comment.resolvedBy] : null,
      resolvedAt:
        comment.resolvedDaysAgo === undefined
          ? null
          : daysAgo(comment.resolvedDaysAgo, 11),
    })),
  );
  return tasks;
}

async function seed(): Promise<void> {
  await dataSource.initialize();
  try {
    await removeOldDemoData();
    const users = await createUsers();
    const tasks = new Map<string, Task>();
    for (const project of DEMO_PROJECTS) {
      for (const [name, task] of await createProject(project, users)) {
        tasks.set(name, task);
      }
    }

    await dataSource.getRepository(WorkSession).save({
      taskId: tasks.get(RUNNING_SESSION.task)!.taskId,
      userId: users[RUNNING_SESSION.user],
      startedAt: new Date(now.getTime() - 35 * 60 * 1000),
      endedAt: null,
    });

    console.log(
      `Demo data created (${DEMO_PROJECTS.length} projects, ${tasks.size} tasks).`,
    );
    console.table(
      Object.entries(DEMO_USERS).map(([key, userName]) => ({
        userName,
        email: emailOf(key as DemoUserKey),
        password: DEMO_PASSWORD,
      })),
    );
  } finally {
    await dataSource.destroy();
  }
}

await seed();
