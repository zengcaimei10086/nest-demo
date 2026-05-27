import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 全局校验
  app.useGlobalPipes(new ValidationPipe());

  // 跨域（可选）
  app.enableCors();

  // ====================== Swagger + JWT 配置 ======================
  const config = new DocumentBuilder()
    .setTitle('NestJS 用户登录 + CRUD')
    .setDescription('完整后端接口文档')
    .setVersion('1.0')
    // 👇 关键：这里加 JWT 授权配置
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: '输入 JWT 令牌',
        in: 'header',
      },
      'JWT-auth', // 这个名字要记住
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  // =================================================================

  await app.listen(3000);
  console.log('服务启动：http://localhost:3000');
  console.log('API 文档：http://localhost:3000/api');
}
bootstrap();