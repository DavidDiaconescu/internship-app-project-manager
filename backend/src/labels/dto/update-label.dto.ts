import { IsEnum, ValidateIf } from 'class-validator';
import { LabelColor } from '../entities/label-color.enum.js';
import { LABEL_NAME_MAX } from '../../common/constants/label.constants.js';
import { IsRequiredText } from '../../common/decorators/is-required-text.decorator.js';

export class UpdateLabelDto {
  @ValidateIf((_, value) => value !== undefined)
  @IsRequiredText(LABEL_NAME_MAX, 'Label name')
  labelName?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsEnum(LabelColor, {
    message: 'Label color must be one of the predefined label colors',
  })
  labelColor?: LabelColor;
}
