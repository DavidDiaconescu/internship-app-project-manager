import { ConflictException } from '@nestjs/common';
import { QueryFailedError } from 'typeorm';

// Postgres code for a unique constraint violation
const UNIQUE_VIOLATION = '23505';

export async function rejectDuplicate<T>(
  action: () => Promise<T>,
  message: string,
): Promise<T> {
  try {
    return await action();
  } catch (error) {
    if (
      error instanceof QueryFailedError &&
      (error.driverError as { code?: string }).code === UNIQUE_VIOLATION
    ) {
      throw new ConflictException(message);
    }
    throw error;
  }
}
