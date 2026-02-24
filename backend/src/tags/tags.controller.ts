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
import { CreateTagDto } from './dto/create-tag.dto';
import { UpdateTagDto } from './dto/update-tag.dto';
import { TagService } from './tags.service';
import { JwtAuthGuard } from 'src/guards/jwt-auth.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { RolesGuard } from 'src/guards/roles.guard';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';
import { DeleteManyTagDto } from './dto/delete-many.dto';

@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN, Role.AC_USER)
@Controller('tags')
export class TagController {
  constructor(private readonly tagService: TagService) {}

  @Post()
  create(@Body() dto: CreateTagDto) {
    return this.tagService.create(dto);
  }

  @Get()
  findAll(@Query() query: PaginationQueryDto) {
    return this.tagService.findAll(query);
  }

  @Get('names')
  async getAllTopiTagName() {
    return this.tagService.getAllTagNames();
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string) {
    return this.tagService.findBySlug(slug);
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() dto: UpdateTagDto) {
    return this.tagService.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.tagService.delete(id);
  }

  @Post('delete-many')
  deleteMany(@Body() dto: DeleteManyTagDto) {
    return this.tagService.deleteMany(dto.ids);
  }
}
