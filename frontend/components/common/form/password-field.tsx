import { TextField } from '@/components/common/form/text-field';
import type { ValidatedField } from '@/hooks/common/use-validated-field';

type PasswordFieldProps = {
    id: string;
    field: ValidatedField;
    autoComplete: 'current-password' | 'new-password';
    maxLength?: number;
    placeholder?: string;
};

export function PasswordField({ id, field, autoComplete, maxLength, placeholder }: PasswordFieldProps) {
    return (
        <TextField
            id={id}
            label="Password"
            type="password"
            autoComplete={autoComplete}
            required
            value={field.value}
            onChange={field.handleChange}
            maxLength={maxLength}
            placeholder={placeholder}
            error={field.error}
        />
    );
}
