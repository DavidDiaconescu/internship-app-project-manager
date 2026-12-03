import { endSession } from '@/lib/auth/auth-cookie';

export async function GET() {
    await endSession();
}
