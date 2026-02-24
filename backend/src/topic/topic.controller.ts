import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Patch,
  UseGuards,
  Delete,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { Role } from '@prisma/client';
import { CreateTopicDto } from './dto/create-topic.dto';
import { UpdateTopicDto } from './dto/update-topic.dto';
import { TopicService } from './topic.service';
import { JwtAuthGuard } from 'src/guards/jwt-auth.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { RolesGuard } from 'src/guards/roles.guard';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';
import { DeleteManyTopicDto } from './dto/delete-many-topic.dto';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN, Role.AC_USER)
@Controller('topics')
export class TopicController {
  constructor(private readonly topicService: TopicService) {}

  @Post()
  create(@Body() dto: CreateTopicDto) {
    return this.topicService.create(dto);
  }

  @Get()
  findAll(@Query() query: PaginationQueryDto) {
    return this.topicService.findAll(query);
  }

  @Get('names')
  async getAllTopicName() {
    return this.topicService.getAllTopicNames();
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string) {
    return this.topicService.findBySlug(slug);
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() dto: UpdateTopicDto) {
    return this.topicService.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.topicService.delete(id);
  }

  @Post('delete-many')
  deleteMany(@Body() dto: DeleteManyTopicDto) {
    return this.topicService.deleteMany(dto.ids);
  }
}
