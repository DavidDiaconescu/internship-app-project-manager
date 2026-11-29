import { applyDecorators } from '@nestjs/common';
import { Transform } from 'class-transformer';
import { IsEmail, MaxLength } from 'class-validator';
import { EMAIL_MAX } from '../../common/constants/auth.constants.js';

export function IsUserEmail(): PropertyDecorator {
  return applyDecorators(
    Transform(({ value }) =>
      typeof value === 'string' ? value.trim().toLowerCase() : value,
    ),
    IsEmail({}, { message: 'Email must be a valid email address' }),
    MaxLength(EMAIL_MAX, {
      message: `Email must be at most ${EMAIL_MAX} characters`,
    }),
  );
}
