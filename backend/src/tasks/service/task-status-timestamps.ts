import { TaskStatus } from '../entities/task-status.enum.js';
import type {
  StatusTimestamps,
  StatusTracking,
} from '../types/task-status.types.js';

type CurrentStatus = {
  status: TaskStatus | null;
  startedAt: Date | null;
};

export function getStatusTimestamps(
  current: CurrentStatus,
  nextStatus: TaskStatus,
  now: Date,
): StatusTimestamps {
  const timestamps: StatusTimestamps = {};

  if (nextStatus === TaskStatus.IN_PROGRESS && current.startedAt === null) {
    timestamps.startedAt = now;
  }

  if (nextStatus === TaskStatus.DONE) {
    timestamps.completedAt = now;
  } else if (current.status === TaskStatus.DONE) {
    timestamps.completedAt = null;
  }

  return timestamps;
}

export function buildStatusTracking(
  current: CurrentStatus,
  nextStatus: TaskStatus,
  userId: number,
): StatusTracking {
  return {
    change: { fromStatus: current.status, toStatus: nextStatus, userId },
    timestamps: getStatusTimestamps(current, nextStatus, new Date()),
  };
}
