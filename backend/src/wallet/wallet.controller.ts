import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';

import { WalletService } from './wallet.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Wallet')
@Controller('wallet')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  @Get()
  @ApiOperation({ summary: 'Get user wallet information' })
  @ApiResponse({ status: 200, description: 'Wallet information retrieved' })
  async getWallet(@Request() req) {
    return this.walletService.getWallet(req.user.id);
  }

  @Post('recharge')
  @ApiOperation({ summary: 'Recharge wallet' })
  @ApiResponse({ status: 201, description: 'Wallet recharged successfully' })
  async rechargeWallet(
    @Request() req,
    @Body() rechargeDto: {
      amount: number;
      paymentMethod: string;
      paymentGatewayTransactionId?: string;
    },
  ) {
    return this.walletService.rechargeWallet(
      req.user.id,
      rechargeDto.amount,
      rechargeDto.paymentMethod,
      rechargeDto.paymentGatewayTransactionId,
    );
  }

  @Post('payment')
  @ApiOperation({ summary: 'Make payment from wallet' })
  @ApiResponse({ status: 201, description: 'Payment processed successfully' })
  async makePayment(
    @Request() req,
    @Body() paymentDto: {
      amount: number;
      busId?: string;
      routeId?: string;
      stopId?: string;
    },
  ) {
    return this.walletService.makePayment(
      req.user.id,
      paymentDto.amount,
      paymentDto.busId,
      paymentDto.routeId,
      paymentDto.stopId,
    );
  }

  @Get('transactions')
  @ApiOperation({ summary: 'Get wallet transactions' })
  @ApiResponse({ status: 200, description: 'Transactions retrieved' })
  async getTransactions(
    @Request() req,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    return this.walletService.getTransactions(req.user.id, page, limit);
  }

  @Get('transactions/:id')
  @ApiOperation({ summary: 'Get transaction by ID' })
  @ApiResponse({ status: 200, description: 'Transaction retrieved' })
  @ApiResponse({ status: 404, description: 'Transaction not found' })
  async getTransactionById(@Param('id') id: string) {
    return this.walletService.getTransactionById(id);
  }

  @Post('transactions/:id/refund')
  @ApiOperation({ summary: 'Process refund for transaction' })
  @ApiResponse({ status: 201, description: 'Refund processed successfully' })
  async processRefund(
    @Param('id') id: string,
    @Body('reason') reason: string,
  ) {
    return this.walletService.processRefund(id, reason);
  }
}
