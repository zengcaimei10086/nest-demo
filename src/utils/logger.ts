import { createLogger, format, transports } from 'winston';
import * as path from 'path';

const { combine, timestamp, printf, colorize, json } = format;

// 日志输出格式
const logFormat = printf(({ timestamp, level, message }) => {
  return `[${timestamp}] [${level.toUpperCase()}] ${message}`;
});

export const logger = createLogger({
  format: combine(
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    json(),
  ),
  transports: [
    // 控制台输出（彩色）
    new transports.Console({
      format: combine(colorize(), logFormat),
    }),

    // 所有级别日志写入文件
    new transports.File({
      filename: path.join('logs', 'all.log'),
      maxFiles: 15,
      maxsize: 1024 * 1024 * 5, // 5M
    }),

    // 仅错误日志
    new transports.File({
      filename: path.join('logs', 'error.log'),
      level: 'error',
      maxFiles: 15,
    }),
  ],
});