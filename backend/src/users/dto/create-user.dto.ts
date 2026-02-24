import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  MinLength,
  IsBoolean,
  IsNotEmpty,
  IsDateString,
} from 'class-validator';
import { Role } from '@prisma/client';
import { BooleanTransform } from 'src/common/decorators/transform-boolean.decorator';

export class CreateUserDto {
  @IsEmail()
  @IsNotEmpty()
  email!: string;

  @IsOptional()
  @IsString()
  full_name?: string;

  @IsOptional()
  @MinLength(6)
  password?: string;

  @IsOptional()
  @IsEnum(Role)
  role?: Role;

  @IsOptional()
  googleId?: string;

  @IsOptional()
  company_id?: number;

  @BooleanTransform()
  @IsBoolean()
  @IsOptional()
  status?: boolean;

  @IsOptional()
  @IsString()
  slug?: string;

  @IsOptional()
  @IsDateString({}, { message: 'dob must be a valid ISO 8601 date string' })
  dob?: string;
}
