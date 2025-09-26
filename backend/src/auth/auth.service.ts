import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';

import { User } from '../database/entities/user.entity';
import { Wallet } from '../database/entities/wallet.entity';
import { UsersService } from '../users/users.service';
import { SmsService } from '../common/services/sms.service';

export interface LoginDto {
  phoneNumber: string;
  otp: string;
}

export interface SendOtpDto {
  phoneNumber: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Wallet)
    private walletRepository: Repository<Wallet>,
    private usersService: UsersService,
    private jwtService: JwtService,
    private smsService: SmsService,
  ) {}

  async sendOtp(sendOtpDto: SendOtpDto): Promise<{ message: string }> {
    const { phoneNumber } = sendOtpDto;

    // Validate phone number format
    if (!this.isValidPhoneNumber(phoneNumber)) {
      throw new BadRequestException('Invalid phone number format');
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    // Store OTP in Redis or database (for demo, we'll use a simple approach)
    // In production, use Redis with expiration
    const otpKey = `otp:${phoneNumber}`;
    // await this.redisService.set(otpKey, otp, 300); // 5 minutes expiry

    // Send OTP via SMS
    try {
      await this.smsService.sendOtp(phoneNumber, otp);
    } catch (error) {
      throw new BadRequestException('Failed to send OTP. Please try again.');
    }

    return { message: 'OTP sent successfully' };
  }

  async verifyOtp(loginDto: LoginDto): Promise<AuthResponse> {
    const { phoneNumber, otp } = loginDto;

    // Verify OTP
    const otpKey = `otp:${phoneNumber}`;
    // const storedOtp = await this.redisService.get(otpKey);
    
    // For demo purposes, accept any 6-digit OTP
    if (!otp || otp.length !== 6) {
      throw new UnauthorizedException('Invalid OTP');
    }

    // Remove OTP after successful verification
    // await this.redisService.del(otpKey);

    // Find or create user
    let user = await this.userRepository.findOne({
      where: { phoneNumber },
      relations: ['wallet'],
    });

    if (!user) {
      // Create new user
      user = await this.createUser(phoneNumber);
    }

    // Generate tokens
    const payload = { sub: user.id, phoneNumber: user.phoneNumber };
    const accessToken = this.jwtService.sign(payload);
    const refreshToken = this.jwtService.sign(payload, { expiresIn: '30d' });

    return {
      user,
      accessToken,
      refreshToken,
    };
  }

  async refreshToken(refreshToken: string): Promise<{ accessToken: string }> {
    try {
      const payload = this.jwtService.verify(refreshToken);
      const user = await this.userRepository.findOne({
        where: { id: payload.sub },
      });

      if (!user) {
        throw new UnauthorizedException('User not found');
      }

      const newPayload = { sub: user.id, phoneNumber: user.phoneNumber };
      const accessToken = this.jwtService.sign(newPayload);

      return { accessToken };
    } catch (error) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async validateUser(phoneNumber: string): Promise<User | null> {
    const user = await this.userRepository.findOne({
      where: { phoneNumber },
      relations: ['wallet'],
    });

    if (user && user.isActive) {
      return user;
    }
    return null;
  }

  private async createUser(phoneNumber: string): Promise<User> {
    // Check if user already exists
    const existingUser = await this.userRepository.findOne({
      where: { phoneNumber },
    });

    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    // Create user
    const user = this.userRepository.create({
      phoneNumber,
      isVerified: true,
      isActive: true,
    });

    const savedUser = await this.userRepository.save(user);

    // Create wallet for user
    const wallet = this.walletRepository.create({
      userId: savedUser.id,
      balance: 0,
      currency: 'INR',
      isActive: true,
    });

    await this.walletRepository.save(wallet);

    // Return user with wallet
    return this.userRepository.findOne({
      where: { id: savedUser.id },
      relations: ['wallet'],
    });
  }

  private isValidPhoneNumber(phoneNumber: string): boolean {
    // Basic Indian phone number validation
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phoneNumber);
  }
}
