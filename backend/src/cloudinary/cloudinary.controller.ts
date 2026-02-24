// app.controller.ts
import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFiles,
  Query,
} from '@nestjs/common';
import { CloudinaryService } from './cloudinary.service';
import { FilesInterceptor } from '@nestjs/platform-express';

@Controller('upload')
export class CloudinaryController {
  constructor(private readonly cloudinaryService: CloudinaryService) {}

  @Post('images')
  @UseInterceptors(FilesInterceptor('files'))
  async uploadImage(
    @UploadedFiles() files: Express.Multer.File[],
    @Query('folder') folder: string,
  ) {
    const results = await Promise.all(
      files.map((file) => this.cloudinaryService.uploadFile(file, folder)),
    );
    return results.map((res) => ({
      url: res.secure_url,
      public_id: res.public_id,
    }));
  }
}
