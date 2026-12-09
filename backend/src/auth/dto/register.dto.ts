import { IsString, MaxLength, MinLength } from 'class-validator';
import { IsUserEmail } from '../decorators/is-user-email.decorator.js';
import {
  PASSWORD_MAX,
  PASSWORD_MIN,
  USER_NAME_MAX,
} from '../../common/constants/auth.constants.js';
import { IsRequiredText } from '../../common/decorators/is-required-text.decorator.js';

export class RegisterDto {
  @IsRequiredText(USER_NAME_MAX, 'Name')
  userName: string;

  @IsUserEmail()
  userEmail: string;

  @IsString()
  @MinLength(PASSWORD_MIN, {
    message: `Password must be at least ${PASSWORD_MIN} characters`,
  })
  @MaxLength(PASSWORD_MAX, {
    message: `Password must be at most ${PASSWORD_MAX} characters`,
  })
  password: string;
}
