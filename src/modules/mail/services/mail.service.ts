import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import * as nodemailer from 'nodemailer';
import * as dotenv from 'dotenv';

dotenv.config();

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly transporter: nodemailer.Transporter;

  constructor(
    @InjectQueue('mail-queue') private readonly mailQueue: Queue
  ) {
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });
  }

  /**
   * Gửi mail trực tiếp k
   */
  async sendMail(to: string, subject: string, html: string): Promise<void> {
    try {
      const info = await this.transporter.sendMail({
        from: `"CV Management" <${process.env.MAIL_USER}>`,
        to,
        subject,
        html,
      });
      this.logger.log(`✅ Mail đã gửi đến ${to}: ${info.response}`);
    } catch (error) {
      this.logger.error(`❌ Lỗi khi gửi email đến ${to}`, error.stack);
      throw new Error('Lỗi gửi email');
    }
  }

  /**
   * thêm mail vào hàng đợi queue 
   */
  async addToQueue(to: string, subject: string, html: string): Promise<void> {
    try {
      await this.mailQueue.add(
        'send-mail',
        { to, subject, html }, 
        {
          attempts: 3, 
          backoff: {
            type: 'exponential',
            delay: 5000, 
          },
          removeOnComplete: true,
          removeOnFail: false,
        },
      );
      this.logger.log(`📬 Thêm job gửi mail cho ${to} vào hàng đợi`);
    } catch (error) {
      this.logger.error('❌ Lỗi khi thêm job vào queue', error.stack);
    }
  }
}
