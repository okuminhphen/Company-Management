import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTagDto } from './dto/create-tag.dto';
import { UpdateTagDto } from './dto/update-tag.dto';
import { generateSlug } from 'src/utils/slugtify';
import { Tag } from '@prisma/client';
import { PaginatedTagResult, TagWithPostCount } from 'src/types/type';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';
@Injectable()
export class TagService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateTagDto): Promise<Tag> {
    const slug = generateSlug(dto.name);
    return this.prisma.tag.create({
      data: {
        name: dto.name,
        slug,
      },
    });
  }

  async findAll(query: PaginationQueryDto): Promise<PaginatedTagResult> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const [tags, total] = await this.prisma.$transaction([
      this.prisma.tag.findMany({
        where: { deleted_at: null },
        skip,
        take: limit,
        orderBy: { id: 'asc' },
        include: {
          _count: {
            select: { postTags: true },
          },
        },
      }),
      this.prisma.tag.count({
        where: { deleted_at: null },
      }),
    ]);

    const data: TagWithPostCount[] = tags.map((tag) => ({
      ...tag,
      postsCount: tag._count.postTags,
    }));

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findBySlug(slug: string): Promise<Tag | null> {
    return this.prisma.tag.findUnique({ where: { slug } });
  }

  async update(id: number, dto: UpdateTagDto): Promise<Tag> {
    const data: any = { ...dto };
    if (dto.name) {
      data.slug = generateSlug(dto.name);
    }

    return this.prisma.tag.update({
      where: { id },
      data,
    });
  }

  async delete(id: number): Promise<Tag> {
    return this.prisma.tag.update({
      where: { id },
      data: { deleted_at: new Date() },
    });
  }

  async deleteMany(ids: number[]): Promise<{ count: number }> {
    return this.prisma.tag.updateMany({
      where: { id: { in: ids } },
      data: { deleted_at: new Date() },
    });
  }

  async getAllTagNames() {
    return this.prisma.tag.findMany({
      select: {
        id: true,
        name: true,
      },
      where: { deleted_at: null },
    });
  }
}
