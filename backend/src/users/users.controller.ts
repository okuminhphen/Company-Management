import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Query,
  UseGuards,
  Param,
  ParseIntPipe,
  Req,
  Delete,
} from '@nestjs/common';
import { Request } from 'express';
import { UsersService } from './users.service';
import { JwtAuthGuard } from 'src/guards/jwt-auth.guard';
import { Role } from '@prisma/client';
import { Roles } from 'src/common/decorators/roles.decorator';
import { RolesGuard } from 'src/guards/roles.guard';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ValidateDto } from 'src/common/dto/validate.dto';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';

@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN, Role.AC_USER)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  async create(@Body() dto: CreateUserDto) {
    return this.usersService.createUser(dto);
  }

  @Get()
  getAllUsers(@Query() query: PaginationQueryDto) {
    return this.usersService.getAllUsers(query);
  }

  @Get(':slug')
  async getUserBySlug(@Param('slug') slug: string) {
    return this.usersService.getUserBySlug(slug);
  }

  @Patch(':id')
  async update(
    @Param('id') id: number,
    @Body() body: UpdateUserDto,
    @Req() req: Request,
  ) {
    const dto = await ValidateDto(UpdateUserDto, body);
    return this.usersService.updateUserById(id, dto, req.user);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.deleteUser(id);
  }

  @Post('delete-many')
  async deleteMany(@Body('ids') ids: number[]) {
    return this.usersService.deleteManyUsers(ids);
  }
}
