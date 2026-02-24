import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Patch,
  UseGuards,
  UploadedFile,
  UseInterceptors,
  ParseIntPipe,
  Query,
  Delete,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from 'src/guards/jwt-auth.guard';
import { CompanyService } from './company.service';
import { Role } from '@prisma/client';
import { Roles } from 'src/common/decorators/roles.decorator';
import { RolesGuard } from 'src/guards/roles.guard';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { ValidateDto } from '../common/dto/validate.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';

@Controller('companies')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN, Role.AC_USER)
export class CompanyController {
  constructor(private readonly companiesService: CompanyService) {}

  @Get()
  async findAll(@Query() query: PaginationQueryDto) {
    return this.companiesService.findAllCompanies(query);
  }

  @Get('/names')
  async getAllCompanyName() {
    return this.companiesService.getAllCompanyNames();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.companiesService.findCompanyById(id);
  }

  @Post()
  @UseInterceptors(FileInterceptor('logo'))
  async create(
    @Body() body: CreateCompanyDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.companiesService.createCompany(body, file);
  }

  @Patch(':id')
  @UseInterceptors(FileInterceptor('logo'))
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateCompanyDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    const dto = await ValidateDto(UpdateCompanyDto, body);

    return this.companiesService.updateCompany(id, dto, file);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.companiesService.deleteCompany(id);
  }
}
