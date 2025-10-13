import { Controller, Post, Body } from '@nestjs/common';
import { MailService } from '../services/mail.service';

@Controller('mail')
export class MailController {
  constructor(private readonly mailService: MailService) {}

  /**
   * gửi mail trực tiếpkhông qua queue
   */
  @Post('send')
  async sendMail(
    @Body('to') to: string,
    @Body('subject') subject: string,
    @Body('html') html: string,
  ) {
    await this.mailService.sendMail(to, subject, html);
    return { message: '✅ Email sent successfully (direct)' };
  }

  /**
   * thêm mail vào hàng đợi 
   */
  @Post('queue')
  async queueMail(
    @Body('to') to: string,
    @Body('subject') subject: string,
    @Body('html') html: string,
  ) {
    await this.mailService.addToQueue(to, subject, html);
    return { message: '📤 Mail job added to queue successfully!' };
  }
}
