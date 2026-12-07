import { isProjectActive } from '@/lib/projects/project-status';
import { OWNER_ROLE } from '@/types/members';
import type { ProjectComment } from '@/types/comments';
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
        isCommentWriteAllowed: isActive,
        isAnyCommentModifyAllowed: isOwner && isActive,
        isWorkSessionAllowed: isActive,
    };
}

export function canModifyComment(
    comment: ProjectComment,
    currentUserId: number,
    permissions: ProjectPermissions,
): boolean {
    if (!permissions.isCommentWriteAllowed) return false;
    return permissions.isAnyCommentModifyAllowed || comment.author.userId === currentUserId;
}
