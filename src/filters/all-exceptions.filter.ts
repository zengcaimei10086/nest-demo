import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { logger } from '../utils/logger';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    const message = exception.message || '服务器错误';

    // 🔥 错误日志写入文件
    logger.error(
      `${request.method} ${request.originalUrl} ${status} ${message}`,
      exception.stack
    );

    response.status(status).json({
      code: status,
      message,
      path: request.originalUrl,
      timestamp: new Date().toISOString(),
    });
  }
}