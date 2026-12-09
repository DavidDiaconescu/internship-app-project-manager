import { IsOptional, IsString, MaxLength } from 'class-validator';
import { Trim } from '../../common/decorators/trim.decorator.js';
import { SESSION_NOTE_MAX } from '../../common/constants/work-session.constants.js';

export class StopSessionDto {
  @IsOptional()
  @Trim()
  @IsString()
  @MaxLength(SESSION_NOTE_MAX, {
    message: `Note must be at most ${SESSION_NOTE_MAX} characters`,
  })
  note?: string;
}
