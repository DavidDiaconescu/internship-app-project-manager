import { TaskStatus } from '../entities/task-status.enum.js';
import type { SortOrder } from '../../common/types/sort-order.types.js';

export type TaskSortField = 'taskName' | 'createdAt';

export interface FindTasksOptions {
  projectId?: number;
  search?: string;
  status?: TaskStatus;
  labelIds?: number[];
  sortBy?: TaskSortField;
  sortOrder?: SortOrder;
  page?: number;
  limit?: number;
}
