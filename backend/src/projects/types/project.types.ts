import { Project } from '../entities/project.entity.js';
import { MemberRole } from '../../members/entities/member-role.enum.js';

export type ProjectWithRole = Omit<Project, 'members'> & {
  currentUserRole: MemberRole;
};

export interface PaginatedProjectsWithRole {
  items: ProjectWithRole[];
  total: number;
  page: number;
  limit: number;
}
