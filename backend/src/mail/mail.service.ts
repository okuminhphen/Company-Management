import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { PrismaService } from '../prisma/prisma.service';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  constructor(
    private readonly prisma: PrismaService,
    private readonly mailerService: MailerService,
  ) {}

  @Cron('*/5 * * * *')
  async handleBirthdayCheck() {
    const now = new Date();
    const month = now.getMonth() + 1;
    const day = now.getDate();

    this.logger.log(`Checking birthdays for ${day}/${month}...`);

    const users = await this.prisma.user.findMany({
      where: {
        dob: { not: null },
      },
    });

    for (const user of users) {
      if (
        user.dob &&
        user.dob.getMonth() + 1 === month &&
        user.dob.getDate() === day
      ) {
        await this.mailerService.sendMail({
          to: user.email,
          subject: '🎉 Happy Birthday!',
          template: 'cron',
          context: { full_name: user.full_name || 'Friend' },
        });
        this.logger.log(`Sent birthday email to ${user.email}`);
      }
    }
  }
}
