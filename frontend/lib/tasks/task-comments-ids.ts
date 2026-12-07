export function getCommentsButtonId(taskId: number): string {
    return `task-${taskId}-comments-button`;
}

export function getCommentsPanelId(taskId: number): string {
    return `task-${taskId}-comments`;
}
