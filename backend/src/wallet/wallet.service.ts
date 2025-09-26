import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Wallet } from '../database/entities/wallet.entity';
import { Transaction, TransactionType, TransactionStatus } from '../database/entities/transaction.entity';
import { User } from '../database/entities/user.entity';

@Injectable()
export class WalletService {
  constructor(
    @InjectRepository(Wallet)
    private walletRepository: Repository<Wallet>,
    @InjectRepository(Transaction)
    private transactionRepository: Repository<Transaction>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async getWallet(userId: string): Promise<Wallet> {
    const wallet = await this.walletRepository.findOne({
      where: { userId },
      relations: ['user'],
    });

    if (!wallet) {
      throw new NotFoundException('Wallet not found');
    }

    return wallet;
  }

  async rechargeWallet(
    userId: string,
    amount: number,
    paymentMethod: string,
    paymentGatewayTransactionId?: string,
  ): Promise<Transaction> {
    const wallet = await this.getWallet(userId);

    if (amount <= 0) {
      throw new BadRequestException('Amount must be greater than 0');
    }

    // Create transaction record
    const transaction = this.transactionRepository.create({
      userId,
      walletId: wallet.id,
      type: TransactionType.RECHARGE,
      status: TransactionStatus.PENDING,
      amount,
      balanceBefore: wallet.balance,
      paymentMethod: paymentMethod as any,
      paymentGatewayTransactionId,
      description: `Wallet recharge of ₹${amount}`,
    });

    const savedTransaction = await this.transactionRepository.save(transaction);

    try {
      // Add amount to wallet
      wallet.add(amount);
      await this.walletRepository.save(wallet);

      // Update transaction status
      savedTransaction.markAsCompleted(wallet.balance);
      await this.transactionRepository.save(savedTransaction);

      return savedTransaction;
    } catch (error) {
      // Mark transaction as failed
      savedTransaction.markAsFailed(error.message);
      await this.transactionRepository.save(savedTransaction);
      throw error;
    }
  }

  async makePayment(
    userId: string,
    amount: number,
    busId?: string,
    routeId?: string,
    stopId?: string,
  ): Promise<Transaction> {
    const wallet = await this.getWallet(userId);

    if (amount <= 0) {
      throw new BadRequestException('Amount must be greater than 0');
    }

    if (!wallet.canDeduct(amount)) {
      throw new BadRequestException('Insufficient balance');
    }

    // Create transaction record
    const transaction = this.transactionRepository.create({
      userId,
      walletId: wallet.id,
      busId,
      type: TransactionType.PAYMENT,
      status: TransactionStatus.PENDING,
      amount,
      balanceBefore: wallet.balance,
      paymentMethod: 'wallet',
      description: `Bus fare payment of ₹${amount}`,
      metadata: {
        routeId,
        stopId,
        fare: amount,
      },
    });

    const savedTransaction = await this.transactionRepository.save(transaction);

    try {
      // Deduct amount from wallet
      wallet.deduct(amount);
      await this.walletRepository.save(wallet);

      // Update transaction status
      savedTransaction.markAsCompleted(wallet.balance);
      await this.transactionRepository.save(savedTransaction);

      return savedTransaction;
    } catch (error) {
      // Mark transaction as failed
      savedTransaction.markAsFailed(error.message);
      await this.transactionRepository.save(savedTransaction);
      throw error;
    }
  }

  async getTransactions(
    userId: string,
    page: number = 1,
    limit: number = 10,
  ): Promise<{
    transactions: Transaction[];
    total: number;
    page: number;
    limit: number;
  }> {
    const [transactions, total] = await this.transactionRepository.findAndCount({
      where: { userId },
      relations: ['bus', 'wallet'],
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return {
      transactions,
      total,
      page,
      limit,
    };
  }

  async getTransactionById(transactionId: string): Promise<Transaction> {
    const transaction = await this.transactionRepository.findOne({
      where: { id: transactionId },
      relations: ['user', 'wallet', 'bus'],
    });

    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    return transaction;
  }

  async processRefund(
    transactionId: string,
    reason: string,
  ): Promise<Transaction> {
    const originalTransaction = await this.getTransactionById(transactionId);

    if (!originalTransaction.isRefundable) {
      throw new BadRequestException('Transaction is not refundable');
    }

    const wallet = await this.getWallet(originalTransaction.userId);

    // Create refund transaction
    const refundTransaction = this.transactionRepository.create({
      userId: originalTransaction.userId,
      walletId: wallet.id,
      type: TransactionType.REFUND,
      status: TransactionStatus.PENDING,
      amount: originalTransaction.amount,
      balanceBefore: wallet.balance,
      paymentMethod: 'wallet',
      description: `Refund for transaction ${transactionId}: ${reason}`,
      metadata: {
        originalTransactionId: transactionId,
        reason,
      },
    });

    const savedRefundTransaction = await this.transactionRepository.save(refundTransaction);

    try {
      // Add refund amount to wallet
      wallet.add(originalTransaction.amount);
      await this.walletRepository.save(wallet);

      // Update refund transaction status
      savedRefundTransaction.markAsCompleted(wallet.balance);
      await this.transactionRepository.save(savedRefundTransaction);

      return savedRefundTransaction;
    } catch (error) {
      // Mark refund transaction as failed
      savedRefundTransaction.markAsFailed(error.message);
      await this.transactionRepository.save(savedRefundTransaction);
      throw error;
    }
  }
}
