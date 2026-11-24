import { ArrayUnique, IsArray, IsInt, Min } from 'class-validator';

export class SetTaskLabelsDto {
  @IsArray()
  @ArrayUnique({ message: 'Label ids must be unique' })
  @IsInt({ each: true, message: 'Each label id must be a whole number' })
  @Min(1, { each: true, message: 'Each label id must be at least 1' })
  labelIds: number[];
}
