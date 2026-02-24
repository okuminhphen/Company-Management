import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTopicDto } from 'src/topic/dto/create-topic.dto';
import { UpdateTopicDto } from 'src/topic/dto/update-topic.dto';
import { generateSlug } from 'src/utils/slugtify';
import { Topic } from '@prisma/client';
import { PaginatedTopicResult } from 'src/types/type';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';
@Injectable()
export class TopicService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateTopicDto): Promise<Topic> {
    const slug = generateSlug(dto.name);
    return this.prisma.topic.create({
      data: {
        name: dto.name,
        slug,
      },
    });
  }

  async findAll(query: PaginationQueryDto): Promise<PaginatedTopicResult> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const [topics, total] = await this.prisma.$transaction([
      this.prisma.topic.findMany({
        where: { deleted_at: null },
        skip,
        take: limit,
        orderBy: { id: 'asc' },
        include: {
          _count: {
            select: { posts: true },
          },
        },
      }),
      this.prisma.topic.count({ where: { deleted_at: null } }),
    ]);
    const data = topics.map((topic) => ({
      ...topic,
      postsCount: topic._count.posts,
    }));

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getAllTopicNames() {
    return this.prisma.topic.findMany({
      select: {
        id: true,
        name: true,
      },
      where: { deleted_at: null },
    });
  }

  async findBySlug(slug: string): Promise<Topic | null> {
    return this.prisma.topic.findUnique({ where: { slug } });
  }

  async update(id: number, dto: UpdateTopicDto): Promise<Topic> {
    const data: any = { ...dto };
    if (dto.name) {
      data.slug = generateSlug(dto.name);
    }

    return this.prisma.topic.update({
      where: { id },
      data,
    });
  }

  async delete(id: number): Promise<Topic> {
    return this.prisma.topic.update({
      where: { id },
      data: { deleted_at: new Date() },
    });
  }

  async deleteMany(ids: number[]): Promise<{ count: number }> {
    return this.prisma.topic.updateMany({
      where: { id: { in: ids } },
      data: { deleted_at: new Date() },
    });
  }
}
