import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { MailConsumer } from './mail.consumer';
import { MailService } from './mail.service';

@Module({
  imports: [
    // 注册队列：队列名字 = mail-queue
    BullModule.registerQueue({
      name: 'mail-queue',
    }),
  ],
  providers: [MailService, MailConsumer],
  exports: [MailService],
})
export class MailModule {}