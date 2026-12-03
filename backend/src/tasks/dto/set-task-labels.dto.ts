import { ArrayUnique, IsArray, IsInt, Min } from 'class-validator';

export class SetTaskLabelsDto {
  @IsArray()
  @ArrayUnique({ message: 'labelIds must not contain duplicates' })
  @IsInt({ each: true, message: 'Each label id must be a whole number' })
  @Min(1, { each: true, message: 'Each label id must be at least 1' })
  labelIds: number[];
}
