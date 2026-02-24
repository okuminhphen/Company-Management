import { PartialType } from '@nestjs/mapped-types';
import { CreateCompanyDto } from './create-company.dto';
import { IsBoolean } from 'class-validator';
import { BooleanTransform } from 'src/common/decorators/transform-boolean.decorator';

export class UpdateCompanyDto extends PartialType(CreateCompanyDto) {
  @BooleanTransform()
  @IsBoolean()
  status?: boolean;
}
