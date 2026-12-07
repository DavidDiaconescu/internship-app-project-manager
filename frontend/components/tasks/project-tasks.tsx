'use client';

import { useState } from 'react';
import { ListFilter, Plus, Tags } from 'lucide-react';
import { Button } from '@/components/common/button';
import { ConfirmDialog } from '@/components/common/confirm-dialog';
import { EmptyState } from '@/components/common/empty-state';
import { ErrorMessage } from '@/components/common/error-message';
import { ReusableModal } from '@/components/common/reusable-modal';
import { LabelFilter } from '@/components/labels/label-filter';
import { ManageLabelsDialog } from '@/components/labels/manage-labels-dialog';
import { TaskForm } from '@/components/tasks/task-form';
import { TaskList } from '@/components/tasks/task-list';
import { TaskCommentsPanel } from '@/components/comments/task-comments-panel';
import { useEntityDialogs } from '@/hooks/common/use-entity-dialogs';
import { useTaskLabelFilter } from '@/hooks/tasks/use-task-label-filter';
import { useSelectedTask } from '@/hooks/tasks/use-selected-task';
import { getCommentsButtonId } from '@/lib/tasks/task-comments-ids';
import { createLabelAction, deleteLabelAction, updateLabelAction } from '@/lib/labels/labels.actions';
import { createTaskAction, deleteTaskAction, updateTaskAction } from '@/lib/tasks/tasks.actions';
import type { TaskComment } from '@/types/comments';
import type { Label, LabelFormValues } from '@/types/labels';
import type { ProjectPermissions } from '@/types/projects';
import type { Task, TaskFormValues } from '@/types/tasks';

type ProjectTasksProps = {
    projectId: number;
    tasks: Task[];
    totalTasks: number;
    labels: Label[];
    selectedLabelIds: number[];
    permissions: ProjectPermissions;
    projectStatusLabel: string;
    selectedTaskId?: number;
    comments: TaskComment[];
};

export function ProjectTasks({
    projectId,
    tasks,
    totalTasks,
    labels,
    selectedLabelIds,
    permissions,
    projectStatusLabel,
    selectedTaskId,
    comments,
}: ProjectTasksProps) {
    const dialogs = useEntityDialogs<Task>();
    const taskToDelete = dialogs.itemToDelete;
    const filter = useTaskLabelFilter(selectedLabelIds);
    const [isManagingLabels, setIsManagingLabels] = useState(false);
    const selection = useSelectedTask(selectedTaskId);
    const selectedTask = tasks.find((task) => task.taskId === selection.selectedTaskId);
    const isSelectionLoaded = selection.selectedTaskId === selectedTaskId;

    function createLabel(values: LabelFormValues) {
        return createLabelAction(projectId, values);
    }

    async function deleteLabel(labelId: number) {
        const result = await deleteLabelAction(labelId);
        if (!result.error) {
            filter.removeFromFilter(labelId);
        }
        return result;
    }

    async function handleSubmit(values: TaskFormValues): Promise<void> {
        await dialogs.submitForm((task) =>
            task ? updateTaskAction(task.taskId, values) : createTaskAction(projectId, values),
        );
    }

    function closeComments(taskId: number) {
        selection.clearTask();
        document.getElementById(getCommentsButtonId(taskId))?.focus();
    }

    function confirmDelete() {
        dialogs.confirmDelete((task) => deleteTaskAction(task.taskId));
    }

    return (
        <section className="mt-4 border-t border-zinc-100 pt-4" aria-label="Project tasks">
            <h3 className="mb-3 text-sm font-semibold text-zinc-900">
                Tasks <span className="font-normal text-zinc-500">({totalTasks})</span>
            </h3>

            {(labels.length > 0 || permissions.isTaskEditAllowed) && (
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                    <LabelFilter
                        labels={labels}
                        selectedIds={filter.selectedLabelIds}
                        onChange={filter.setSelectedLabelIds}
                    />
                    {permissions.isTaskEditAllowed && (
                        <div className="ml-auto flex flex-wrap items-center gap-2">
                            {permissions.isLabelManageAllowed && (
                                <Button variant="secondary" onClick={() => setIsManagingLabels(true)}>
                                    <Tags size={16} aria-hidden="true" />
                                    Manage labels
                                </Button>
                            )}
                            <Button onClick={dialogs.openCreate}>
                                <Plus size={16} aria-hidden="true" />
                                Add task
                            </Button>
                        </div>
                    )}
                </div>
            )}

            {!permissions.isTaskEditAllowed && (
                <p className="mb-3 rounded-lg bg-zinc-100 px-3 py-2 text-sm text-zinc-600">
                    This project is {projectStatusLabel.toLowerCase()}. Tasks are read-only.
                </p>
            )}

            <ErrorMessage message={dialogs.deleteError} className="mb-3" />

            <div className={`transition-opacity ${filter.isPending ? 'opacity-60' : ''}`} aria-busy={filter.isPending}>
                {filter.isFiltering && tasks.length === 0 ? (
                    <EmptyState
                        title="No matching tasks"
                        message="No task has any of the selected labels."
                        icon={<ListFilter size={22} aria-hidden="true" />}
                        action={
                            <Button variant="secondary" onClick={filter.clearFilter}>
                                Clear filter
                            </Button>
                        }
                    />
                ) : (
                    <TaskList
                        tasks={tasks}
                        permissions={permissions}
                        selectedTaskId={selection.selectedTaskId}
                        onSelect={(task) => selection.toggleTask(task.taskId)}
                        onEdit={dialogs.openEdit}
                        onDelete={dialogs.requestDelete}
                    />
                )}
            </div>

            {selectedTask && (
                <TaskCommentsPanel
                    key={selectedTask.taskId}
                    task={selectedTask}
                    comments={isSelectionLoaded ? comments : []}
                    isLoading={!isSelectionLoaded}
                    permissions={permissions}
                    projectStatusLabel={projectStatusLabel}
                    onClose={() => closeComments(selectedTask.taskId)}
                />
            )}

            <ReusableModal
                isOpen={dialogs.isFormOpen}
                onClose={dialogs.closeForm}
                title={dialogs.editingItem ? 'Edit task' : 'New task'}
                description={dialogs.editingItem ? 'Update the task details.' : 'Add a name and optional details.'}
            >
                <TaskForm
                    task={dialogs.editingItem}
                    projectLabels={labels}
                    onCreateLabel={createLabel}
                    permissions={permissions}
                    error={dialogs.formError}
                    onClose={dialogs.closeForm}
                    onSubmit={handleSubmit}
                />
            </ReusableModal>

            <ManageLabelsDialog
                isOpen={isManagingLabels}
                labels={labels}
                onClose={() => setIsManagingLabels(false)}
                onCreate={createLabel}
                onUpdate={updateLabelAction}
                onDelete={deleteLabel}
            />

            <ConfirmDialog
                isOpen={taskToDelete !== null}
                title="Delete task"
                message={`Delete "${taskToDelete?.taskName ?? ''}"? This cannot be undone.`}
                isPending={dialogs.isDeleting}
                onConfirm={confirmDelete}
                onCancel={dialogs.cancelDelete}
            />
        </section>
    );
}
