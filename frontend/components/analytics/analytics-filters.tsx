'use client';

import { DateField } from '@/components/common/form/date-field';
import { SelectField } from '@/components/common/form/select-field';
import { FROM_PARAM, PROJECT_PARAM, TO_PARAM } from '@/lib/analytics/analytics-query';
import type { AnalyticsPeriod } from '@/types/analytics';
import type { ProjectOption } from '@/types/projects';

const ALL_PROJECTS = '';

type AnalyticsFiltersProps = {
    period: AnalyticsPeriod;
    projectFilter?: {
        projects: ProjectOption[];
        selectedProjectId?: number;
    };
    isUpdating: boolean;
    onChange: (name: string, value: string) => void;
};

export function AnalyticsFilters({ period, projectFilter, isUpdating, onChange }: AnalyticsFiltersProps) {
    return (
        <div className="flex flex-wrap items-end gap-4">
            {projectFilter && (
                <SelectField
                    label="Project"
                    value={projectFilter.selectedProjectId ? String(projectFilter.selectedProjectId) : ALL_PROJECTS}
                    options={[
                        { value: ALL_PROJECTS, label: 'All my projects' },
                        ...projectFilter.projects.map((project) => ({
                            value: String(project.projectId),
                            label: project.projectName,
                        })),
                    ]}
                    onChange={(value) => onChange(PROJECT_PARAM, value)}
                />
            )}
            <DateField
                id="analytics-from"
                label="From"
                value={period.from ?? ''}
                onChange={(value) => onChange(FROM_PARAM, value)}
            />
            <DateField
                id="analytics-to"
                label="To"
                value={period.to ?? ''}
                onChange={(value) => onChange(TO_PARAM, value)}
            />
            {isUpdating && (
                <p className="pb-2.5 text-sm text-zinc-500" role="status">
                    Updating…
                </p>
            )}
        </div>
    );
}
