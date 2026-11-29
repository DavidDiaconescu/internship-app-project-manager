import { IsNotEmpty, IsString } from 'class-validator';
import { IsUserEmail } from '../decorators/is-user-email.decorator.js';

export class LoginDto {
  @IsUserEmail()
  userEmail: string;

  @IsString()
  @IsNotEmpty()
  password: string;
}
