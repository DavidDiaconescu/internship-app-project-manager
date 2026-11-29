import type { Metadata } from 'next';
import { AuthCard } from '@/components/auth/auth-card';
import { RegisterForm } from '@/components/auth/register-form';
import { LOGIN_PATH } from '@/lib/common/routes';

export const metadata: Metadata = {
    title: 'Create account · Project Manager',
};

export default function RegisterPage() {
    return (
        <AuthCard
            title="Create account"
            description="Sign up to start managing your projects."
            footerText="Already have an account?"
            footerLinkLabel="Log in"
            footerHref={LOGIN_PATH}
        >
            <RegisterForm />
        </AuthCard>
    );
}
