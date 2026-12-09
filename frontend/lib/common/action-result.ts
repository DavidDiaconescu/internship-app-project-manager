import { revalidatePath } from 'next/cache';
import { ApiError, SERVER_ERROR_MESSAGE } from '@/lib/common/api';
import { HTTP_STATUS } from '@/lib/common/http-status';
import { HOME_PATH } from '@/lib/common/routes';
import { isValidId } from '@/lib/common/ids';

export type ActionResult = {
    error?: string;
};

const INVALID_ID_MESSAGE = 'Invalid id.';

const USER_FACING_STATUSES: number[] = [
    HTTP_STATUS.BAD_REQUEST,
    HTTP_STATUS.UNAUTHORIZED,
    HTTP_STATUS.FORBIDDEN,
    HTTP_STATUS.NOT_FOUND,
    HTTP_STATUS.CONFLICT,
];

function toErrorMessage(error: unknown): string | null {
    if (!(error instanceof ApiError)) return null;
    if (USER_FACING_STATUSES.includes(error.status)) return error.message;
    if (error.status >= HTTP_STATUS.INTERNAL_SERVER_ERROR) return SERVER_ERROR_MESSAGE;
    return null;
}

export async function run(op: () => Promise<unknown>): Promise<ActionResult> {
    try {
        await op();
    } catch (e) {
        const message = toErrorMessage(e);
        if (message === null) throw e;
        return { error: message };
    }
    revalidatePath(HOME_PATH);
    return {};
}

export async function runWithIds(ids: unknown[], op: () => Promise<unknown>): Promise<ActionResult> {
    if (!ids.every(isValidId)) return { error: INVALID_ID_MESSAGE };
    return run(op);
}
