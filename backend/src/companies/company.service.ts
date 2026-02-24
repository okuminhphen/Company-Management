import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { CloudinaryService } from 'src/cloudinary/cloudinary.service';
import { PaginatedCompanyResult } from 'src/types/type';
import { Company } from '@prisma/client';

@Injectable()
export class CompanyService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cloudinary: CloudinaryService,
  ) {}

  async createCompany(
    dto: CreateCompanyDto,
    file?: Express.Multer.File,
  ): Promise<Company> {
    let logoUrl = '';
    if (file) {
      try {
        const uploaded = await this.cloudinary.uploadFile(file, 'companies');
        logoUrl = uploaded.secure_url;
      } catch (error) {
        console.log('Error from create company: ', error);
        throw new BadRequestException('Upload logo failed');
      }
    }

    return this.prisma.company.create({
      data: {
        name: dto.name,
        address: dto.address,
        expired_time: new Date(dto.expired_time),
        max_users: dto.max_users,
        status: dto.status ?? true,
        logo: logoUrl,
      },
    });
  }

  async findAllCompanies(
    query: PaginationQueryDto,
  ): Promise<PaginatedCompanyResult> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const [data, total] = await this.prisma.$transaction([
      this.prisma.company.findMany({
        skip,
        take: limit,
        orderBy: { id: 'asc' },
      }),
      this.prisma.company.count(),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findCompanyById(id: number): Promise<Company> {
    return this.prisma.company.findUniqueOrThrow({ where: { id } });
  }

  async getAllCompanyNames() {
    return this.prisma.company.findMany({
      select: {
        id: true,
        name: true,
      },
      where: { deleted_at: null },
    });
  }

  async updateCompany(
    id: number,
    dto: UpdateCompanyDto,
    file?: Express.Multer.File,
  ): Promise<Company> {
    let logoUrl: string | undefined;

    if (file) {
      try {
        const uploaded = await this.cloudinary.uploadFile(file);
        logoUrl = uploaded.secure_url;
      } catch (error) {
        console.log('Error from update company: ', error);
        throw new BadRequestException('Upload logo failed');
      }
    }

    return this.prisma.company.update({
      where: { id },
      data: {
        ...dto,
        expired_time: new Date(dto.expired_time as string),
        logo: logoUrl,
      },
    });
  }

  async deleteCompany(id: number): Promise<Company> {
    const company = await this.prisma.company.findUnique({ where: { id } });

    if (!company) {
      throw new NotFoundException('Company not found');
    }

    return this.prisma.company.delete({ where: { id } });
  }
}
