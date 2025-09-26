import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class SmsService {
  private readonly logger = new Logger(SmsService.name);

  constructor(private configService: ConfigService) {}

  async sendOtp(phoneNumber: string, otp: string): Promise<void> {
    try {
      // In production, integrate with Twilio or similar SMS service
      const message = `Your AdBuz OTP is: ${otp}. Valid for 5 minutes.`;
      
      this.logger.log(`SMS sent to ${phoneNumber}: ${message}`);
      
      // Simulate SMS sending delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For development, log the OTP to console
      if (this.configService.get('NODE_ENV') === 'development') {
        this.logger.log(`[DEV] OTP for ${phoneNumber}: ${otp}`);
      }
    } catch (error) {
      this.logger.error(`Failed to send SMS to ${phoneNumber}:`, error);
      throw error;
    }
  }

  async sendNotification(phoneNumber: string, message: string): Promise<void> {
    try {
      this.logger.log(`Notification sent to ${phoneNumber}: ${message}`);
      
      // Simulate SMS sending delay
      await new Promise(resolve => setTimeout(resolve, 1000));
    } catch (error) {
      this.logger.error(`Failed to send notification to ${phoneNumber}:`, error);
      throw error;
    }
  }
}
