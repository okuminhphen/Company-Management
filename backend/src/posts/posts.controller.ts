import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Patch,
  Query,
} from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  create(@Body() dto: CreatePostDto) {
    console.log(dto);
    return this.postsService.createPost(dto);
  }

  @Get()
  findAll(@Query() query: PaginationQueryDto) {
    return this.postsService.findAllPosts(query);
  }

  @Get(':slug')
  findBySlug(@Param('slug') slug: string) {
    return this.postsService.findPostBySlug(slug);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdatePostDto) {
    return this.postsService.updatePost(+id, dto);
  }

  @Delete(':id')
  softDelete(@Param('id') id: string) {
    return this.postsService.deletePost(+id);
  }

  @Delete()
  softDeleteMany(@Query('ids') ids: string) {
    const idsArray = ids.split(',').map((id) => +id);
    return this.postsService.deleteManyPosts(idsArray);
  }
}
