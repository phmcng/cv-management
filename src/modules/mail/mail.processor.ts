import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { MailService } from './services/mail.service';
import { Logger } from '@nestjs/common';

@Processor('mail-queue')
export class MailProcessor extends WorkerHost {
  private readonly logger = new Logger(MailProcessor.name);

  constructor(private readonly mailService: MailService) {
    super();
  }

  async process(job: Job<any>): Promise<void> {
    const { to, subject, html } = job.data;

    try {
      this.logger.log(`📨 Đang xử lý job gửi mail đến ${to}...`);
      await this.mailService.sendMail(to, subject, html);
      this.logger.log(`✅ Gửi mail thành công đến ${to}`);
    } catch (error) {
      this.logger.error(`❌ Lỗi khi xử lý job gửi mail đến ${to}`, error.stack);
      throw error;
    }
  }
}
