import { ProjectStatus } from '../entities/project-status.enum.js';
import type { SortOrder } from '../../common/types/sort-order.types.js';

// shared types for the project list query.
// they live here (not in the repository) so the HTTP layer (DTO) doesn't depend on the persistence layer;
// both the DTO and the repository import them from this file

// the only fields the list can be sorted by (requirement: name and creation date)
export type ProjectSortField = 'projectName' | 'createdAt';

// everything the project list can receive: search, filter, sort and pagination.
// every field is optional, so they can be combined in any way
export interface FindProjectsOptions {
  search?: string; // text searched in the project name
  status?: ProjectStatus; // missing = all projects
  sortBy?: ProjectSortField;
  sortOrder?: SortOrder;
  page?: number; // starts from 1
  limit?: number; // projects per page
}
