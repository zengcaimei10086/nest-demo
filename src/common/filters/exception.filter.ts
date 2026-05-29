import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { RESPONSE_CODE } from '../constants/response.constant';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse<Response>();

    // 默认 500
    let code = RESPONSE_CODE.SERVER_ERROR;
    let message = '服务器内部错误';

    // 如果是 Nest 内置 HttpException（400/403/404...）
    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      message = exception.message;

      switch (status) {
        case HttpStatus.BAD_REQUEST:
          code = RESPONSE_CODE.BAD_REQUEST;
          break;
        case HttpStatus.UNAUTHORIZED:
          code = RESPONSE_CODE.UNAUTHORIZED;
          break;
        case HttpStatus.FORBIDDEN:
          code = RESPONSE_CODE.FORBIDDEN;
          break;
        case HttpStatus.NOT_FOUND:
          code = RESPONSE_CODE.NOT_FOUND;
          break;
        default:
          code = RESPONSE_CODE.SERVER_ERROR;
      }
    }
     // 🔥 关键：强制打印完整错误栈
    console.error('❌ GLOBAL ERROR:', exception);
    // 最终统一格式
    res.status(HttpStatus.OK).json({
      code,
      message,
      data: null,
    });
  }
}