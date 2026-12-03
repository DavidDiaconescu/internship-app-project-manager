import {
  IsEnum,
  IsNotEmpty,
  IsString,
  MaxLength,
  ValidateIf,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { LabelColor } from '../entities/label-color.enum.js';
import { LABEL_NAME_MAX } from '../../common/constants/label.constants.js';

export class UpdateLabelDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @IsNotEmpty()
  @MaxLength(LABEL_NAME_MAX, {
    message: `Label name must be at most ${LABEL_NAME_MAX} characters`,
  })
  labelName?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsEnum(LabelColor, {
    message: 'Label color must be one of the predefined label colors',
  })
  labelColor?: LabelColor;
}
