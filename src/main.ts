import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { GlobalExceptionFilter } from './common/filters/exception.filter';
import { LoggerMiddleware } from './middleware/logger.middleware';
import { AllExceptionsFilter } from './filters/all-exceptions.filter';
async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
   // 全局日志
  app.use(new LoggerMiddleware().use);
   // 全局异常过滤
  app.useGlobalFilters(new AllExceptionsFilter());
  // 全局参数校验
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true, // 自动把 query 里的 string 转成 number
    transformOptions: {
      enableImplicitConversion: true,
    },
  }));
  app.enableCors();

  // 配置静态资源：访问 /uploads 映射到本地 uploads 文件夹（图片直接通过URL访问）
  app.useStaticAssets(join(__dirname, '..', 'uploads'), {
    prefix: '/uploads',
  });

  // Swagger + JWT 配置
  const config = new DocumentBuilder()
    .setTitle('个人博客 API')
    .setDescription('支持文章+图片上传')
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: '输入 JWT 令牌',
        in: 'header',
      },
      'JWT-auth',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  // 全局拦截器、过滤器
  app.useGlobalInterceptors(new ResponseInterceptor());
  app.useGlobalFilters(new GlobalExceptionFilter());
  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log('服务启动：http://localhost:3000');
  console.log('API 文档：http://localhost:3000/api');
}
bootstrap();
