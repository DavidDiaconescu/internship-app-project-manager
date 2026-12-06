import { isProjectActive } from '@/lib/projects/project-status';
import { OWNER_ROLE } from '@/types/members';
import type { Project, ProjectPermissions } from '@/types/projects';

export function getProjectPermissions(project: Project): ProjectPermissions {
    const isOwner = project.currentUserRole === OWNER_ROLE;
    const isActive = isProjectActive(project);

    return {
        isProjectManageAllowed: isOwner,
        isTaskEditAllowed: isActive,
        isTaskDeleteAllowed: isOwner && isActive,
        isLabelManageAllowed: isOwner && isActive,
        isDoneTaskReopenAllowed: isOwner,
    };
}
