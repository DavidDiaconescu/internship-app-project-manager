import { IsUserEmail } from '../../auth/decorators/is-user-email.decorator.js';

export class AddMemberDto {
  @IsUserEmail()
  userEmail: string;
}
