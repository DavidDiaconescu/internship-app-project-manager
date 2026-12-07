import { IsBoolean } from 'class-validator';

export class SetCommentResolutionDto {
  @IsBoolean({ message: 'isResolved must be true or false' })
  isResolved: boolean;
}
