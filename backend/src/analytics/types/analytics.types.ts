import type { TaskPriority } from '../../tasks/entities/task-priority.enum.js';

export type AnalyticsPeriod = {
  from?: string;
  to?: string;
};

export type DateRange = {
  start?: Date;
  end?: Date;
};

export type WeeklyCount = {
  weekStart: string;
  count: number;
};

export type PriorityShare = {
  priority: TaskPriority;
  minutes: number;
  percent: number;
};

export type MemberContribution = {
  userId: number;
  userName: string;
  workedMinutes: number;
  completedTasks: number;
};

export type AgingTask = {
  taskId: number;
  taskName: string;
  ageMinutes: number;
};

export type UserAnalytics = {
  period: AnalyticsPeriod;
  projectId: number | null;
  averageMinutesPerTask: number | null;
  averageMinutesPerProject: number | null;
  averageCycleTimeMinutes: number | null;
  throughputPerWeek: WeeklyCount[];
  workInProgress: number;
  onTimeDeliveryRate: number | null;
  overdueTasks: number;
  timeByPriority: PriorityShare[];
};

export type ProjectAnalytics = {
  period: AnalyticsPeriod;
  projectId: number;
  totalTasks: number;
  doneTasks: number;
  progressPercent: number | null;
  averageMinutesPerTask: number | null;
  averageLeadTimeMinutes: number | null;
  averageCycleTimeMinutes: number | null;
  throughputPerWeek: WeeklyCount[];
  contributions: MemberContribution[];
  workItemAge: AgingTask[];
  bugRatioPercent: number | null;
};
