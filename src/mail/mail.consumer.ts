import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Processor('mail-queue')
export class MailConsumer extends WorkerHost {
  private readonly logger = new Logger(MailConsumer.name);

  async process(job: Job) {
    const { email, title, content } = job.data;

    this.logger.log(`✅ 准备发送邮件 → ${email}`);

    // ==============================
    // 真实邮箱配置（你改成自己的）
    // ==============================
    const transporter = nodemailer.createTransport({
      host: 'smtp.qq.com',
      port: 465,
      secure: true,
      auth: {
        user: '1483853871@qq.com', // 👈 改成你的
        pass: 'edzbkkwyfbzujage', // 👈 必须是授权码，不是密码！
      },
    });

    // 发送
    await transporter.sendMail({
      from: `1256032001@qq.com`, // 你的邮箱
      to: email,
      subject: title,
      text: content,
    });

    this.logger.log(`✅ 邮件发送成功 → ${email}`);
  }
}