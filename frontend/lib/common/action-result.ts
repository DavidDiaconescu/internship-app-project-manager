import { revalidatePath } from 'next/cache';
import { ApiError } from '@/lib/common/api';

export type ActionResult = {
    error?: string;
};

export async function run(op: () => Promise<unknown>): Promise<ActionResult> {
    try {
        await op();
    } catch (e) {
        if (e instanceof ApiError && (e.status === 400 || e.status === 404 || e.status === 409)) {
            return { error: e.message };
        }
        throw e;
    }
    revalidatePath('/');
    return {};
}
