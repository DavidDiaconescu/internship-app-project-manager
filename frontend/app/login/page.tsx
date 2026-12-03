import type { Metadata } from 'next';
import { AuthCard } from '@/components/auth/auth-card';
import { LoginForm } from '@/components/auth/login-form';
import { REGISTER_PATH } from '@/lib/common/routes';

export const metadata: Metadata = {
    title: 'Log in · Project Manager',
};

export default function LoginPage() {
    return (
        <AuthCard
            title="Log in"
            description="Welcome back. Log in to manage your projects."
            footerText="Don't have an account?"
            footerLinkLabel="Create one"
            footerHref={REGISTER_PATH}
        >
            <LoginForm />
        </AuthCard>
    );
}
