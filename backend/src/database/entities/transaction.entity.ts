import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';

import { User } from './user.entity';
import { Wallet } from './wallet.entity';
import { Bus } from './bus.entity';

export enum TransactionType {
  RECHARGE = 'recharge',
  PAYMENT = 'payment',
  REFUND = 'refund',
  CASHBACK = 'cashback',
  PENALTY = 'penalty',
}

export enum TransactionStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
}

export enum PaymentMethod {
  WALLET = 'wallet',
  UPI = 'upi',
  CARD = 'card',
  NET_BANKING = 'net_banking',
  CASH = 'cash',
}

@Entity('transactions')
export class Transaction {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  @Index()
  userId: string;

  @Column({ type: 'uuid' })
  walletId: string;

  @Column({ type: 'uuid', nullable: true })
  busId?: string;

  @Column({ type: 'enum', enum: TransactionType })
  type: TransactionType;

  @Column({ type: 'enum', enum: TransactionStatus, default: TransactionStatus.PENDING })
  status: TransactionStatus;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  balanceBefore?: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  balanceAfter?: number;

  @Column({ default: 'INR' })
  currency: string;

  @Column({ type: 'enum', enum: PaymentMethod, nullable: true })
  paymentMethod?: PaymentMethod;

  @Column({ nullable: true })
  paymentGatewayTransactionId?: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ type: 'json', nullable: true })
  metadata?: {
    routeId?: string;
    stopId?: string;
    distance?: number;
    fare?: number;
    discount?: number;
    cashback?: number;
    paymentGatewayResponse?: any;
  };

  @Column({ nullable: true })
  failureReason?: string;

  @ManyToOne(() => User, (user) => user.transactions)
  @JoinColumn({ name: 'userId' })
  user: User;

  @ManyToOne(() => Wallet, (wallet) => wallet.transactions)
  @JoinColumn({ name: 'walletId' })
  wallet: Wallet;

  @ManyToOne(() => Bus, (bus) => bus.transactions)
  @JoinColumn({ name: 'busId' })
  bus?: Bus;

  @CreateDateColumn()
  @Index()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Helper methods
  get isSuccessful(): boolean {
    return this.status === TransactionStatus.COMPLETED;
  }

  get isPending(): boolean {
    return this.status === TransactionStatus.PENDING;
  }

  get isFailed(): boolean {
    return this.status === TransactionStatus.FAILED;
  }

  get isRefundable(): boolean {
    return this.isSuccessful && 
           (this.type === TransactionType.PAYMENT || this.type === TransactionType.RECHARGE);
  }

  get netAmount(): number {
    const discount = this.metadata?.discount || 0;
    const cashback = this.metadata?.cashback || 0;
    return this.amount - discount + cashback;
  }

  markAsCompleted(balanceAfter: number): void {
    this.status = TransactionStatus.COMPLETED;
    this.balanceAfter = balanceAfter;
  }

  markAsFailed(reason: string): void {
    this.status = TransactionStatus.FAILED;
    this.failureReason = reason;
  }
}
