import { applyDecorators } from '@nestjs/common';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { Trim } from './trim.decorator.js';

export function IsRequiredText(
  max: number,
  fieldLabel: string,
): PropertyDecorator {
  return applyDecorators(
    Trim(),
    IsString(),
    IsNotEmpty(),
    MaxLength(max, {
      message: `${fieldLabel} must be at most ${max} characters`,
    }),
  );
}
