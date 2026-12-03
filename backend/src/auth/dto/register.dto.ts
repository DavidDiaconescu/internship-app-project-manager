import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator';
import { Trim } from '../../common/decorators/trim.decorator.js';
import { IsUserEmail } from '../decorators/is-user-email.decorator.js';
import {
  PASSWORD_MAX,
  PASSWORD_MIN,
  USER_NAME_MAX,
} from '../../common/constants/auth.constants.js';

export class RegisterDto {
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(USER_NAME_MAX, {
    message: `Name must be at most ${USER_NAME_MAX} characters`,
  })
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
