import type { Task } from '../entities/task.entity.js';
import type { TaskStatusChange } from '../entities/task-status-change.entity.js';

export type StatusTimestamps = Partial<Pick<Task, 'startedAt' | 'completedAt'>>;

export type StatusTracking = {
  change: Pick<TaskStatusChange, 'fromStatus' | 'toStatus' | 'userId'>;
  timestamps: StatusTimestamps;
};
