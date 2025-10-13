import { Controller, Get, Post, Body } from '@nestjs/common';
import { CandidateService } from './candidate.service';
import { CreateCandidateDto } from './dto/create-candidate.dto';
import { MailService } from '../mail/services/mail.service';

@Controller('candidates')
export class CandidateController {
  constructor(
    private candidateService: CandidateService,
    private mailService: MailService,
  ) {}

  @Get()
  async getAll() {
    const data = await this.candidateService.findAll();
    return {
      message: `Có ${data.length} ứng viên.`,
      data,
    };
  }

  @Post()
  async create(@Body() body: CreateCandidateDto) {
    const newCan = await this.candidateService.create(body);

    await this.mailService.sendMail(
      newCan.email,
      'Chào mừng đến với CV Management!',
      `
        <h2>Xin chào ${newCan.name} 👋</h2>
        <p>Bạn đã đăng ký thành công tài khoản trong hệ thống CV Management!</p>
      `,
    );

    return {
      message: 'Tạo ứng viên thành công và đã gửi email chào mừng!',
      data: newCan,
    };
  }
}
