import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class MailService {
  constructor(
    @InjectQueue('mail-queue') private readonly mailQueue: Queue,
  ) {}

  // 发送邮件 → 加入队列，立刻返回，不等待
  async sendMail(email: string, title: string, content: string) {
    await this.mailQueue.add('send-mail', {
      email,
      title,
      content,
    });
    return '邮件已加入发送队列';
  }
}