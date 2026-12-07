import { LabelColor } from '../../labels/entities/label-color.enum.js';
import { ProjectStatus } from '../../projects/entities/project-status.enum.js';
import { TaskPriority } from '../../tasks/entities/task-priority.enum.js';
import { TaskStatus } from '../../tasks/entities/task-status.enum.js';
import type {
  DemoComment,
  DemoProject,
  DemoTask,
  DemoUserKey,
} from './demo-data.js';

const { TO_DO, IN_PROGRESS, DONE } = TaskStatus;
const { LOW, MEDIUM, HIGH } = TaskPriority;

const STATUS_CYCLE = [DONE, DONE, IN_PROGRESS, TO_DO, DONE, TO_DO, IN_PROGRESS];
const PRIORITY_CYCLE = [MEDIUM, HIGH, LOW, HIGH, MEDIUM, LOW, LOW];
const DONE_DUE_OFFSETS = [1, -2, 3, undefined, 0, -4];
const OPEN_DUE_OFFSETS = [-4, 2, 7, undefined, -1, 12];
const DESCRIPTIONS = [
  'Agreed in the last planning meeting.',
  'Check the acceptance criteria in the project brief before starting.',
  'Small change, but it blocks other tasks.',
];
const LABEL_COLORS = [
  LabelColor.RED,
  LabelColor.BLUE,
  LabelColor.GREEN,
  LabelColor.PURPLE,
  LabelColor.AMBER,
];

export type GeneratedProject = {
  name: string;
  description: string;
  status: ProjectStatus;
  createdDaysAgo: number;
  owner: DemoUserKey;
  members: DemoUserKey[];
  labels: string[];
  taskNames: string[];
  comments?: DemoComment[];
};

type TaskTeam = {
  createdDaysAgo: number;
  isCompleted: boolean;
  team: DemoUserKey[];
  labels: string[];
};

function buildTask(
  name: string,
  index: number,
  count: number,
  team: TaskTeam,
): DemoTask {
  const status = team.isCompleted
    ? DONE
    : STATUS_CYCLE[index % STATUS_CYCLE.length];
  const createdDaysAgo = Math.max(
    2,
    team.createdDaysAgo -
      1 -
      Math.floor((index * (team.createdDaysAgo - 3)) / count),
  );
  const people = team.team;
  const worker = people[(index + 1) % people.length];
  const helper = people[(index + 2) % people.length];
  const workers =
    index % 3 === 0 && helper !== worker ? [worker, helper] : [worker];
  const label =
    team.labels.length > 0
      ? team.labels[index % team.labels.length]
      : undefined;
  const labels = [
    label,
    index % 4 === 0 && team.labels.includes('Bug') ? 'Bug' : undefined,
  ];

  const task: DemoTask = {
    name,
    description:
      index % 3 === 1 ? DESCRIPTIONS[index % DESCRIPTIONS.length] : undefined,
    priority: PRIORITY_CYCLE[index % PRIORITY_CYCLE.length],
    status,
    labels: [...new Set(labels.filter((value) => value !== undefined))],
    createdDaysAgo,
    creator: people[index % people.length],
  };

  if (status === DONE) {
    const startedDaysAgo = Math.max(1, createdDaysAgo - 1);
    const completedDaysAgo = Math.max(1, startedDaysAgo - (1 + (index % 6)));
    const dueOffset = DONE_DUE_OFFSETS[index % DONE_DUE_OFFSETS.length];
    return {
      ...task,
      startedDaysAgo,
      completedDaysAgo,
      dueInDays:
        dueOffset === undefined ? undefined : -completedDaysAgo + dueOffset,
      workers,
      completer: worker,
    };
  }

  const dueInDays = OPEN_DUE_OFFSETS[index % OPEN_DUE_OFFSETS.length];
  if (status === IN_PROGRESS) {
    return {
      ...task,
      startedDaysAgo: Math.max(1, createdDaysAgo - 1 - (index % 3)),
      dueInDays,
      workers,
    };
  }
  return { ...task, dueInDays };
}

export function buildTasks(
  names: string[],
  project: Pick<
    DemoProject,
    'createdDaysAgo' | 'owner' | 'members' | 'status'
  > & {
    labels: string[];
  },
): DemoTask[] {
  const team: TaskTeam = {
    createdDaysAgo: project.createdDaysAgo,
    isCompleted: project.status === ProjectStatus.COMPLETED,
    team: [project.owner, ...project.members],
    labels: project.labels,
  };
  return names.map((name, index) => buildTask(name, index, names.length, team));
}

export function buildProject(project: GeneratedProject): DemoProject {
  return {
    name: project.name,
    description: project.description,
    status: project.status,
    createdDaysAgo: project.createdDaysAgo,
    owner: project.owner,
    members: project.members,
    labels: project.labels.map((name, index) => ({
      name,
      color: LABEL_COLORS[index % LABEL_COLORS.length],
    })),
    tasks: buildTasks(project.taskNames, project),
    comments: project.comments ?? [],
  };
}
