'use client';

import type { FormEvent } from 'react';
import { Button } from '@/components/common/button';
import { ErrorMessage } from '@/components/common/error-message';
import { EmailField } from '@/components/common/form/email-field';
import { PasswordField } from '@/components/common/form/password-field';
import { TextField } from '@/components/common/form/text-field';
import { useActionSubmit } from '@/hooks/common/use-action-submit';
import { useNameField } from '@/hooks/common/use-name-field';
import { useValidatedField, validateAll } from '@/hooks/common/use-validated-field';
import { registerAction } from '@/lib/auth/auth.actions';
import { NAME_MAX, PASSWORD_MAX, validateEmail, validateNewPassword } from '@/lib/common/validation';

export function RegisterForm() {
    const nameField = useNameField('');
    const email = useValidatedField('', validateEmail);
    const password = useValidatedField('', validateNewPassword);
    const { serverError, isPending, submit } = useActionSubmit(registerAction);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!validateAll([nameField, email, password])) return;

        submit({
            userName: nameField.name.trim(),
            userEmail: email.value.trim(),
            password: password.value,
        });
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 p-5">
            <TextField
                id="register-name"
                label="Name"
                autoComplete="name"
                required
                value={nameField.name}
                onChange={nameField.handleNameChange}
                maxLength={NAME_MAX}
                placeholder="Jane Doe"
                error={nameField.nameError}
            />
            <EmailField id="register-email" field={email} />
            <PasswordField
                id="register-password"
                field={password}
                autoComplete="new-password"
                maxLength={PASSWORD_MAX}
                placeholder="At least 8 characters"
            />
            <ErrorMessage message={serverError} />
            <Button type="submit" disabled={isPending}>
                {isPending ? 'Creating account…' : 'Create account'}
            </Button>
        </form>
    );
}
