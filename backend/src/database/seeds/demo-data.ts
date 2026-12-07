import { LabelColor } from '../../labels/entities/label-color.enum.js';
import { ProjectStatus } from '../../projects/entities/project-status.enum.js';
import { TaskPriority } from '../../tasks/entities/task-priority.enum.js';
import { TaskStatus } from '../../tasks/entities/task-status.enum.js';

export const DEMO_EMAIL_DOMAIN = '@demo.test';
export const DEMO_PASSWORD = 'password123';

export const DEMO_USERS = {
  ana: 'Ana Popescu',
  mihai: 'Mihai Ionescu',
  elena: 'Elena Georgescu',
  andrei: 'Andrei Dumitru',
  ioana: 'Ioana Stan',
} as const;

export type DemoUserKey = keyof typeof DEMO_USERS;

export type DemoTask = {
  name: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  labels?: string[];
  createdDaysAgo: number;
  startedDaysAgo?: number;
  completedDaysAgo?: number;
  dueInDays?: number;
  creator: DemoUserKey;
  workers?: DemoUserKey[];
  completer?: DemoUserKey;
};

export type DemoComment = {
  author: DemoUserKey;
  content: string;
  daysAgo: number;
  resolvedBy?: DemoUserKey;
  resolvedDaysAgo?: number;
  editedDaysAgo?: number;
};

export type DemoProject = {
  name: string;
  description?: string;
  status: ProjectStatus;
  createdDaysAgo: number;
  owner: DemoUserKey;
  members: DemoUserKey[];
  labels: { name: string; color: LabelColor }[];
  tasks: DemoTask[];
  comments: DemoComment[];
};

const { TO_DO, IN_PROGRESS, DONE } = TaskStatus;
const { LOW, MEDIUM, HIGH } = TaskPriority;

const BUG_LABEL = { name: 'Bug', color: LabelColor.RED };

export const DEMO_PROJECTS: DemoProject[] = [
  {
    name: 'Website Redesign',
    description: 'New company website: modern design, faster pages and a blog.',
    status: ProjectStatus.ACTIVE,
    createdDaysAgo: 42,
    owner: 'ana',
    members: ['mihai', 'elena'],
    labels: [
      BUG_LABEL,
      { name: 'Frontend', color: LabelColor.BLUE },
      { name: 'Backend', color: LabelColor.GREEN },
      { name: 'Design', color: LabelColor.PURPLE },
      { name: 'Urgent', color: LabelColor.ORANGE },
    ],
    tasks: [
      {
        name: 'Audit the current website',
        priority: MEDIUM,
        status: DONE,
        labels: ['Design'],
        createdDaysAgo: 40,
        startedDaysAgo: 39,
        completedDaysAgo: 36,
        dueInDays: -35,
        creator: 'ana',
        workers: ['ana', 'elena'],
        completer: 'ana',
      },
      {
        name: 'Create wireframes',
        description: 'Homepage, product page and blog.',
        priority: HIGH,
        status: DONE,
        labels: ['Design'],
        createdDaysAgo: 38,
        startedDaysAgo: 36,
        completedDaysAgo: 30,
        dueInDays: -32,
        creator: 'ana',
        workers: ['elena'],
        completer: 'elena',
      },
      {
        name: 'Set up the Next.js project',
        priority: MEDIUM,
        status: DONE,
        labels: ['Frontend'],
        createdDaysAgo: 35,
        startedDaysAgo: 34,
        completedDaysAgo: 33,
        dueInDays: -30,
        creator: 'ana',
        workers: ['mihai'],
        completer: 'mihai',
      },
      {
        name: 'Fix broken contact form',
        priority: HIGH,
        status: DONE,
        labels: ['Bug', 'Urgent'],
        createdDaysAgo: 30,
        startedDaysAgo: 29,
        completedDaysAgo: 28,
        dueInDays: -28,
        creator: 'elena',
        workers: ['mihai'],
        completer: 'mihai',
      },
      {
        name: 'Design system tokens',
        description: 'Colors, spacing and typography as CSS variables.',
        priority: MEDIUM,
        status: DONE,
        labels: ['Design', 'Frontend'],
        createdDaysAgo: 28,
        startedDaysAgo: 25,
        completedDaysAgo: 19,
        dueInDays: -20,
        creator: 'ana',
        workers: ['elena', 'mihai'],
        completer: 'elena',
      },
      {
        name: 'Homepage hero section',
        priority: HIGH,
        status: DONE,
        labels: ['Frontend'],
        createdDaysAgo: 24,
        startedDaysAgo: 21,
        completedDaysAgo: 14,
        dueInDays: -12,
        creator: 'ana',
        workers: ['mihai', 'ana'],
        completer: 'mihai',
      },
      {
        name: 'Login page crashes on Safari',
        priority: HIGH,
        status: DONE,
        labels: ['Bug'],
        createdDaysAgo: 18,
        startedDaysAgo: 17,
        completedDaysAgo: 16,
        creator: 'mihai',
        workers: ['mihai'],
        completer: 'ana',
      },
      {
        name: 'API for blog posts',
        priority: MEDIUM,
        status: DONE,
        labels: ['Backend'],
        createdDaysAgo: 20,
        startedDaysAgo: 15,
        completedDaysAgo: 7,
        dueInDays: -5,
        creator: 'ana',
        workers: ['ana'],
        completer: 'ana',
      },
      {
        name: 'Image optimization',
        priority: LOW,
        status: DONE,
        labels: ['Frontend'],
        createdDaysAgo: 12,
        startedDaysAgo: 10,
        completedDaysAgo: 3,
        dueInDays: 2,
        creator: 'elena',
        workers: ['elena'],
        completer: 'elena',
      },
      {
        name: 'Product page layout',
        description: 'Gallery, price box and reviews.',
        priority: HIGH,
        status: IN_PROGRESS,
        labels: ['Frontend', 'Design'],
        createdDaysAgo: 14,
        startedDaysAgo: 9,
        dueInDays: -2,
        creator: 'ana',
        workers: ['mihai', 'elena'],
      },
      {
        name: 'Search endpoint',
        priority: MEDIUM,
        status: IN_PROGRESS,
        labels: ['Backend'],
        createdDaysAgo: 10,
        startedDaysAgo: 6,
        dueInDays: 3,
        creator: 'ana',
        workers: ['ana'],
      },
      {
        name: 'Broken links in the footer',
        priority: LOW,
        status: IN_PROGRESS,
        labels: ['Bug'],
        createdDaysAgo: 5,
        startedDaysAgo: 3,
        dueInDays: 1,
        creator: 'elena',
        workers: ['elena'],
      },
      {
        name: 'Accessibility review',
        priority: LOW,
        status: TO_DO,
        createdDaysAgo: 8,
        dueInDays: 10,
        creator: 'ana',
      },
      {
        name: 'SEO meta tags',
        priority: MEDIUM,
        status: TO_DO,
        labels: ['Frontend'],
        createdDaysAgo: 6,
        dueInDays: -1,
        creator: 'mihai',
      },
      {
        name: 'Cookie consent banner',
        priority: HIGH,
        status: TO_DO,
        labels: ['Urgent'],
        createdDaysAgo: 2,
        dueInDays: 4,
        creator: 'ana',
      },
    ],
    comments: [
      {
        author: 'ana',
        content:
          'Kick-off notes: we want the new homepage live before the holidays.',
        daysAgo: 38,
      },
      {
        author: 'mihai',
        content: 'The Safari crash only happens on iOS 17. I will take it.',
        daysAgo: 18,
        resolvedBy: 'ana',
        resolvedDaysAgo: 16,
      },
      {
        author: 'elena',
        content: 'Do we have the final copy for the product page?',
        daysAgo: 9,
      },
      {
        author: 'ana',
        content:
          'Please use the timer on tasks so the analytics stay accurate.',
        daysAgo: 2,
        editedDaysAgo: 1,
      },
    ],
  },
  {
    name: 'Mobile App',
    description: 'iOS and Android app for customers.',
    status: ProjectStatus.ACTIVE,
    createdDaysAgo: 32,
    owner: 'mihai',
    members: ['ana', 'andrei'],
    labels: [
      BUG_LABEL,
      { name: 'iOS', color: LabelColor.SKY },
      { name: 'Android', color: LabelColor.LIME },
    ],
    tasks: [
      {
        name: 'Set up the React Native project',
        priority: MEDIUM,
        status: DONE,
        createdDaysAgo: 30,
        startedDaysAgo: 29,
        completedDaysAgo: 27,
        dueInDays: -27,
        creator: 'mihai',
        workers: ['mihai'],
        completer: 'mihai',
      },
      {
        name: 'Push notifications',
        priority: HIGH,
        status: DONE,
        labels: ['iOS', 'Android'],
        createdDaysAgo: 25,
        startedDaysAgo: 22,
        completedDaysAgo: 12,
        dueInDays: -14,
        creator: 'mihai',
        workers: ['andrei', 'mihai'],
        completer: 'andrei',
      },
      {
        name: 'Onboarding screens',
        priority: MEDIUM,
        status: DONE,
        createdDaysAgo: 20,
        startedDaysAgo: 18,
        completedDaysAgo: 6,
        dueInDays: -5,
        creator: 'mihai',
        workers: ['ana', 'mihai'],
        completer: 'mihai',
      },
      {
        name: 'Crash on app start (Android 14)',
        priority: HIGH,
        status: DONE,
        labels: ['Bug', 'Android'],
        createdDaysAgo: 15,
        startedDaysAgo: 14,
        completedDaysAgo: 13,
        dueInDays: -13,
        creator: 'andrei',
        workers: ['andrei'],
        completer: 'andrei',
      },
      {
        name: 'Offline mode',
        priority: HIGH,
        status: IN_PROGRESS,
        createdDaysAgo: 18,
        startedDaysAgo: 11,
        dueInDays: 5,
        creator: 'mihai',
        workers: ['andrei'],
      },
      {
        name: 'Dark mode',
        priority: LOW,
        status: IN_PROGRESS,
        labels: ['iOS'],
        createdDaysAgo: 10,
        startedDaysAgo: 4,
        dueInDays: -3,
        creator: 'ana',
        workers: ['ana'],
      },
      {
        name: 'App Store screenshots',
        priority: LOW,
        status: TO_DO,
        createdDaysAgo: 7,
        dueInDays: 6,
        creator: 'mihai',
      },
      {
        name: 'Login token refresh bug',
        priority: HIGH,
        status: TO_DO,
        labels: ['Bug'],
        createdDaysAgo: 3,
        dueInDays: 2,
        creator: 'andrei',
      },
    ],
    comments: [
      {
        author: 'andrei',
        content: 'The Android build is green again.',
        daysAgo: 13,
        resolvedBy: 'mihai',
        resolvedDaysAgo: 12,
      },
      {
        author: 'ana',
        content: 'Should dark mode follow the system setting?',
        daysAgo: 4,
      },
    ],
  },
  {
    name: 'Marketing Campaign Q4',
    description: 'Autumn campaign: social media, newsletter and landing page.',
    status: ProjectStatus.COMPLETED,
    createdDaysAgo: 62,
    owner: 'elena',
    members: ['ana'],
    labels: [{ name: 'Social', color: LabelColor.PINK }],
    tasks: [
      {
        name: 'Campaign brief',
        priority: MEDIUM,
        status: DONE,
        createdDaysAgo: 60,
        startedDaysAgo: 59,
        completedDaysAgo: 55,
        dueInDays: -55,
        creator: 'elena',
        workers: ['elena'],
        completer: 'elena',
      },
      {
        name: 'Social media visuals',
        priority: HIGH,
        status: DONE,
        labels: ['Social'],
        createdDaysAgo: 55,
        startedDaysAgo: 50,
        completedDaysAgo: 40,
        dueInDays: -42,
        creator: 'elena',
        workers: ['ana', 'elena'],
        completer: 'ana',
      },
      {
        name: 'Newsletter',
        priority: LOW,
        status: DONE,
        createdDaysAgo: 50,
        startedDaysAgo: 45,
        completedDaysAgo: 35,
        dueInDays: -35,
        creator: 'elena',
        workers: ['elena'],
        completer: 'elena',
      },
      {
        name: 'Landing page copy',
        priority: MEDIUM,
        status: DONE,
        createdDaysAgo: 45,
        startedDaysAgo: 40,
        completedDaysAgo: 38,
        dueInDays: -36,
        creator: 'ana',
        workers: ['ana'],
        completer: 'ana',
      },
      {
        name: 'Results report',
        priority: MEDIUM,
        status: DONE,
        createdDaysAgo: 40,
        startedDaysAgo: 34,
        completedDaysAgo: 30,
        dueInDays: -30,
        creator: 'elena',
        workers: ['elena'],
        completer: 'elena',
      },
    ],
    comments: [
      {
        author: 'elena',
        content: 'Campaign finished. Thanks, everyone!',
        daysAgo: 30,
        resolvedBy: 'ana',
        resolvedDaysAgo: 29,
      },
    ],
  },
  {
    name: 'Legacy CRM Migration',
    description: 'Move customers and invoices from the old CRM.',
    status: ProjectStatus.ARCHIVED,
    createdDaysAgo: 72,
    owner: 'ana',
    members: ['andrei'],
    labels: [{ name: 'Data', color: LabelColor.INDIGO }],
    tasks: [
      {
        name: 'Export customer data',
        priority: HIGH,
        status: DONE,
        labels: ['Data'],
        createdDaysAgo: 70,
        startedDaysAgo: 68,
        completedDaysAgo: 64,
        creator: 'ana',
        workers: ['andrei'],
        completer: 'andrei',
      },
      {
        name: 'Map old fields to the new schema',
        priority: MEDIUM,
        status: DONE,
        labels: ['Data'],
        createdDaysAgo: 66,
        startedDaysAgo: 64,
        completedDaysAgo: 58,
        creator: 'ana',
        workers: ['ana', 'andrei'],
        completer: 'ana',
      },
      {
        name: 'Migrate invoices',
        priority: HIGH,
        status: IN_PROGRESS,
        createdDaysAgo: 60,
        startedDaysAgo: 57,
        dueInDays: -50,
        creator: 'ana',
        workers: ['andrei'],
      },
      {
        name: 'Decommission the old server',
        priority: LOW,
        status: TO_DO,
        createdDaysAgo: 55,
        creator: 'ana',
      },
    ],
    comments: [
      {
        author: 'ana',
        content: 'Project paused: the budget moved to next year.',
        daysAgo: 50,
      },
    ],
  },
  {
    name: 'Internal Tools',
    description: 'Small scripts and bots for the team.',
    status: ProjectStatus.ACTIVE,
    createdDaysAgo: 22,
    owner: 'andrei',
    members: ['elena'],
    labels: [BUG_LABEL, { name: 'Tooling', color: LabelColor.TEAL }],
    tasks: [
      {
        name: 'Time tracking report',
        priority: MEDIUM,
        status: DONE,
        labels: ['Tooling'],
        createdDaysAgo: 20,
        startedDaysAgo: 18,
        completedDaysAgo: 10,
        dueInDays: -9,
        creator: 'andrei',
        workers: ['andrei'],
        completer: 'andrei',
      },
      {
        name: 'Fix the VPN script',
        priority: HIGH,
        status: DONE,
        labels: ['Bug'],
        createdDaysAgo: 9,
        startedDaysAgo: 9,
        completedDaysAgo: 8,
        creator: 'elena',
        workers: ['andrei'],
        completer: 'andrei',
      },
      {
        name: 'Slack bot for stand-ups',
        priority: MEDIUM,
        status: IN_PROGRESS,
        labels: ['Tooling'],
        createdDaysAgo: 12,
        startedDaysAgo: 8,
        dueInDays: 7,
        creator: 'andrei',
        workers: ['elena', 'andrei'],
      },
      {
        name: 'Inventory spreadsheet import',
        priority: LOW,
        status: TO_DO,
        createdDaysAgo: 4,
        dueInDays: 14,
        creator: 'andrei',
      },
    ],
    comments: [
      {
        author: 'elena',
        content: 'The stand-up bot posts at 9:30. Is that OK for everyone?',
        daysAgo: 3,
      },
    ],
  },
  ...[
    { name: 'Office Move', tasks: ['Book the movers', 'Order new desks'] },
    {
      name: 'Hiring Pipeline',
      tasks: ['Write the job ad for a junior developer'],
    },
    {
      name: 'Customer Survey',
      tasks: ['Choose the survey tool', 'Draft the questions'],
    },
    { name: 'Security Audit', tasks: ['Update all dependencies'] },
    { name: 'Documentation Hub', tasks: [] },
    { name: 'Data Warehouse', tasks: [] },
    { name: 'Team Offsite', tasks: [] },
  ].map(({ name, tasks }, index): DemoProject => ({
    name,
    status: ProjectStatus.ACTIVE,
    createdDaysAgo: 15 - index,
    owner: 'ana',
    members: [],
    labels: [],
    tasks: tasks.map((taskName) => ({
      name: taskName,
      priority: LOW,
      status: TO_DO,
      createdDaysAgo: 14 - index,
      dueInDays: 10 + index,
      creator: 'ana',
    })),
    comments: [],
  })),
];

export const SESSION_NOTES = [
  'First pass done, needs review.',
  'Fixed the edge cases we found yesterday.',
  'Pair session, cleaned up the layout.',
  'Waiting for feedback before continuing.',
];
