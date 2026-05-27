// src/upload/upload.service.ts
import { Injectable } from '@nestjs/common';
import { join } from 'path';
import { createWriteStream } from 'fs';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class UploadService {
  uploadFile(file: Express.Multer.File) {
    // 双重保险
    if (!file) throw new Error('文件不存在');

    // 取扩展名
    const ext = file.originalname?.split('.').pop() || 'jpg'; // 👈 可选链
    const fileName = `${uuidv4()}.${ext}`;
    const filePath = join(__dirname, '../../uploads', fileName);

    const stream = createWriteStream(filePath);
    stream.write(file.buffer);
    stream.end();

    return {
      url: `http://localhost:3000/uploads/${fileName}`,
      fileName,
    };
  }
}