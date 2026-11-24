import {
  IsEnum,
  IsNotEmpty,
  IsString,
  MaxLength,
  ValidateIf,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { LabelColor } from '../entities/label-color.enum.js';

export class UpdateLabelDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @IsNotEmpty()
  @MaxLength(50, { message: 'Label name must be at most 50 characters' })
  labelName?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsEnum(LabelColor, {
    message: 'Label color must be one of the predefined label colors',
  })
  labelColor?: LabelColor;
}
