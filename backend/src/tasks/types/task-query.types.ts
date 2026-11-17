import { TaskStatus } from '../entities/task-status.enum.js';
import type { SortOrder } from '../../projects/types/project-query.types.js';

export type TaskSortField = 'taskName' | 'createdAt';

export interface FindTasksOptions {
  projectId?: number;
  search?: string;
  status?: TaskStatus;
  sortBy?: TaskSortField;
  sortOrder?: SortOrder;
  page?: number;
  limit?: number;
}
