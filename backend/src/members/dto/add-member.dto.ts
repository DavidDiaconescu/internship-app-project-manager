import { IsInt, Min } from 'class-validator';

export class AddMemberDto {
  @IsInt({ message: 'User id must be a whole number' })
  @Min(1, { message: 'User id must be at least 1' })
  userId: number;
}
