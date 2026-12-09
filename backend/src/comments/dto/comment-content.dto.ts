import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { Trim } from '../../common/decorators/trim.decorator.js';
import { COMMENT_CONTENT_MAX } from '../../common/constants/comment.constants.js';

export class CommentContentDto {
  @Trim()
  @IsString()
  @IsNotEmpty({ message: 'Comment must not be empty' })
  @MaxLength(COMMENT_CONTENT_MAX, {
    message: `Comment must be at most ${COMMENT_CONTENT_MAX} characters`,
  })
  commentContent: string;
}
