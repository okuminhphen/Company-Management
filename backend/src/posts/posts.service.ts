import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import slugify from 'slugify';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';
import { PaginatedUPostResult } from 'src/types/type';

@Injectable()
export class PostsService {
  constructor(private prisma: PrismaService) {}

  async createPost(dto: CreatePostDto) {
    const slug = slugify(dto.title, {
      lower: true,
      strict: true,
      trim: true,
    });
    let finalSlug = slug;
    let count = 1;
    while (await this.prisma.post.findUnique({ where: { slug: finalSlug } })) {
      finalSlug = `${slug}-${count++}`;
    }

    const data = {
      user: { connect: { id: dto.user_id } },
      topic: { connect: { id: dto.topic_id } },
      title: dto.title,
      description: dto.description,
      slug: finalSlug,
      status: dto.status ?? false,
      postTags: dto.tag_ids?.length
        ? {
            create: dto.tag_ids.map((tag_id) => ({
              tag: { connect: { id: Number(tag_id) } },
            })),
          }
        : undefined,
    };

    return this.prisma.post.create({ data });
  }

  async findAllPosts(query: PaginationQueryDto): Promise<PaginatedUPostResult> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;
    const skip = (page - 1) * limit;

    const [data, total] = await this.prisma.$transaction([
      this.prisma.post.findMany({
        where: { deleted_at: null },
        skip,
        take: limit,
        orderBy: { id: 'asc' },
        include: {
          user: {
            select: {
              id: true,
              full_name: true,
            },
          },
          postTags: {
            select: {
              tag: {
                select: { id: true, name: true },
              },
            },
          },
        },
      }),
      this.prisma.post.count({ where: { deleted_at: null } }),
    ]);

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findPostBySlug(slug: string) {
    const post = await this.prisma.post.findFirst({
      where: { slug, deleted_at: null },
      include: {
        postTags: {
          include: {
            tag: true,
          },
        },
      },
    });
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  async updatePost(id: number, dto: UpdatePostDto) {
    return this.prisma.post.update({
      where: { id },
      data: {
        title: dto.title,
        description: dto.description,
        status: dto.status,

        topic: dto.topic_id ? { connect: { id: dto.topic_id } } : undefined,

        user: dto.user_id ? { connect: { id: dto.user_id } } : undefined,

        postTags: dto.tag_ids
          ? {
              deleteMany: {},
              create: dto.tag_ids.map((tagId) => ({
                tag: { connect: { id: Number(tagId) } },
              })),
            }
          : undefined,
      },
      include: {
        postTags: { include: { tag: true } },
      },
    });
  }

  async deletePost(id: number) {
    return this.prisma.post.update({
      where: { id },
      data: { deleted_at: new Date() },
    });
  }

  async deleteManyPosts(ids: number[]) {
    return this.prisma.post.updateMany({
      where: { id: { in: ids } },
      data: { deleted_at: new Date() },
    });
  }
}
