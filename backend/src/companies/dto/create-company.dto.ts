import {
  IsString,
  IsDateString,
  IsBoolean,
  IsInt,
  IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer';
import { BooleanTransform } from 'src/common/decorators/transform-boolean.decorator';

export class CreateCompanyDto {
  @IsString()
  name!: string;

  @IsString()
  address!: string;

  @BooleanTransform()
  @IsBoolean()
  @IsOptional()
  status?: boolean;

  @IsDateString()
  expired_time!: string;

  @IsInt()
  @Type(() => Number)
  max_users!: number;
}
