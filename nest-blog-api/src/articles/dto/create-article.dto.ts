import {
  IsArray,
  IsNotEmpty,
  IsObject,
  IsString,
  ArrayNotEmpty,
} from 'class-validator';

export class CreateArticleDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsObject()
  content: Record<string, any>;

  @IsArray()
  @ArrayNotEmpty()
  tagIds: string[];
}
