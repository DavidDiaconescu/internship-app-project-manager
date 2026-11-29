import { TextField } from '@/components/common/form/text-field';
import type { ValidatedField } from '@/hooks/common/use-validated-field';
import { EMAIL_MAX } from '@/lib/common/validation';

type EmailFieldProps = {
    id: string;
    field: ValidatedField;
};

export function EmailField({ id, field }: EmailFieldProps) {
    return (
        <TextField
            id={id}
            label="Email"
            type="email"
            autoComplete="email"
            required
            value={field.value}
            onChange={field.handleChange}
            maxLength={EMAIL_MAX}
            placeholder="you@example.com"
            error={field.error}
        />
    );
}
