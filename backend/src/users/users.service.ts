import { Injectable, BadRequestException } from '@nestjs/common';
import { Role, User } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PaginatedUserResult } from 'src/types/type';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';
import * as bcrypt from 'bcrypt';
import slugify from 'slugify';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class UsersService {
  constructor(
    private prisma: PrismaService,
    private mailerService: MailerService,
  ) {}

  async findByGoogleId(googleId: string): Promise<User | null> {
    return this.prisma.user.findUnique({
      where: { googleId },
    });
  }

  async getAllUsers(query: PaginationQueryDto): Promise<PaginatedUserResult> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const [data, total] = await this.prisma.$transaction([
      this.prisma.user.findMany({
        skip,
        take: limit,
        orderBy: { id: 'asc' },
        where: { deleted_at: null },
      }),
      this.prisma.user.count({ where: { deleted_at: null } }),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getUserBySlug(slug: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { slug } });
  }
  async createUser(dto: CreateUserDto) {
    const slug = slugify(dto.full_name || dto.email, {
      lower: true,
      strict: true,
    });
    const existingUser = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (existingUser) {
      throw new BadRequestException('Email already exists');
    }

    let hashedPassword: string | null = null;
    if (dto.password) {
      const salt = await bcrypt.genSalt(10);
      hashedPassword = await bcrypt.hash(dto.password, salt);
    }
    const newUser = await this.prisma.user.create({
      data: {
        email: dto.email,
        full_name: dto.full_name ?? null,
        password: hashedPassword,
        role: dto.role ?? Role.MEMBER,
        company_id: dto.company_id ?? null,
        status: dto.status ?? true,
        slug: slug,
        dob: dto.dob ? new Date(dto.dob) : null,
      },
    });

    const { email, full_name, role, company_id, status, dob } = newUser;
    await this.mailerService.sendMail({
      to: newUser.email,
      from: 'noreply@nestjs.com',
      subject: 'Company Account',
      template: 'mail',
      context: {
        email,
        full_name,
        role,
        company_id,
        status,
        dob: dob ? dob.toLocaleDateString() : 'N/A',
      },
    });
    return newUser;
  }

  async updateUserById(id: number, dto: UpdateUserDto, currentUser: any) {
    const existingUser = await this.prisma.user.findUnique({ where: { id } });
    if (!existingUser) {
      throw new BadRequestException('User not found');
    }

    if (dto.email && currentUser.role !== Role.ADMIN) {
      delete dto.email;
    }

    if (dto.email) {
      const existingEmail = await this.prisma.user.findUnique({
        where: { email: dto.email },
      });
      if (existingEmail && existingEmail.id !== id) {
        throw new BadRequestException('Email already exists');
      }
    }

    const updateData = {
      ...dto,
      dob: dto.dob ? new Date(dto.dob) : null,
    };

    if (dto.full_name) {
      updateData.slug = slugify(dto.full_name, { lower: true, strict: true });
    }

    if (dto.password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(dto.password, salt);
    }

    return this.prisma.user.update({
      where: { id },
      data: updateData,
    });
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }

  async deleteUser(id: number): Promise<User> {
    return this.prisma.user.update({
      where: { id },
      data: { deleted_at: new Date() },
    });
  }
  async deleteManyUsers(ids: number[]): Promise<{ count: number }> {
    const result = await this.prisma.user.updateMany({
      where: { id: { in: ids } },
      data: { deleted_at: new Date() },
    });
    return { count: result.count };
  }
}
