import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsArray,
  IsBoolean,
} from 'class-validator';
import { BooleanTransform } from 'src/common/decorators/transform-boolean.decorator';

export class CreatePostDto {
  @IsInt()
  user_id!: number;

  @IsInt()
  topic_id!: number;

  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsString()
  @IsNotEmpty()
  description!: string;

  @BooleanTransform()
  @IsBoolean()
  @IsOptional()
  status?: boolean;

  @IsArray()
  @IsOptional()
  tag_ids?: string[];
}
