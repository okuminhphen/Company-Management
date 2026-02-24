import { Module } from '@nestjs/common';
import { CompanyService } from './company.service';
import { CompanyController } from './company.controller';
import { CloudinaryModule } from 'src/cloudinary/cloudinary.module';
@Module({
  imports: [CloudinaryModule],
  controllers: [CompanyController],
  providers: [CompanyService],
  exports: [],
})
export class CompanyModule {}
