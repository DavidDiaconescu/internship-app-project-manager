'use client';

import type { FormEvent } from 'react';
import { Button } from '@/components/common/button';
import { ErrorMessage } from '@/components/common/error-message';
import { EmailField } from '@/components/common/form/email-field';
import { PasswordField } from '@/components/common/form/password-field';
import { useActionSubmit } from '@/hooks/common/use-action-submit';
import { useValidatedField, validateAll } from '@/hooks/common/use-validated-field';
import { loginAction } from '@/lib/auth/auth.actions';
import { validateEmail, validateRequiredPassword } from '@/lib/common/validation';

export function LoginForm() {
    const email = useValidatedField('', validateEmail);
    const password = useValidatedField('', validateRequiredPassword);
    const { serverError, isPending, submit } = useActionSubmit(loginAction);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!validateAll([email, password])) return;

        submit({ userEmail: email.value.trim(), password: password.value });
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 p-5">
            <EmailField id="login-email" field={email} />
            <PasswordField id="login-password" field={password} autoComplete="current-password" />
            <ErrorMessage message={serverError} />
            <Button type="submit" disabled={isPending}>
                {isPending ? 'Logging in…' : 'Log in'}
            </Button>
        </form>
    );
}
