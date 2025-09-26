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

export enum NotificationType {
  BUS_ARRIVAL = 'bus_arrival',
  ROUTE_UPDATE = 'route_update',
  WALLET_LOW_BALANCE = 'wallet_low_balance',
  PAYMENT_SUCCESS = 'payment_success',
  PAYMENT_FAILED = 'payment_failed',
  SERVICE_ANNOUNCEMENT = 'service_announcement',
  PROMOTION = 'promotion',
  SYSTEM_MAINTENANCE = 'system_maintenance',
}

export enum NotificationPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
}

export enum NotificationStatus {
  SENT = 'sent',
  DELIVERED = 'delivered',
  READ = 'read',
  FAILED = 'failed',
}

@Entity('notifications')
export class Notification {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  @Index()
  userId: string;

  @Column({ type: 'enum', enum: NotificationType })
  @Index()
  type: NotificationType;

  @Column({ type: 'enum', enum: NotificationPriority, default: NotificationPriority.MEDIUM })
  priority: NotificationPriority;

  @Column({ type: 'enum', enum: NotificationStatus, default: NotificationStatus.SENT })
  status: NotificationStatus;

  @Column()
  title: string;

  @Column({ type: 'text' })
  message: string;

  @Column({ type: 'json', nullable: true })
  data?: {
    routeId?: string;
    busId?: string;
    stopId?: string;
    amount?: number;
    transactionId?: string;
    actionUrl?: string;
    deepLink?: string;
  };

  @Column({ type: 'timestamp', nullable: true })
  scheduledFor?: Date;

  @Column({ type: 'timestamp', nullable: true })
  sentAt?: Date;

  @Column({ type: 'timestamp', nullable: true })
  deliveredAt?: Date;

  @Column({ type: 'timestamp', nullable: true })
  readAt?: Date;

  @Column({ type: 'json', nullable: true })
  metadata?: {
    fcmMessageId?: string;
    smsId?: string;
    emailId?: string;
    retryCount?: number;
    errorMessage?: string;
  };

  @ManyToOne(() => User, (user) => user.notifications)
  @JoinColumn({ name: 'userId' })
  user: User;

  @CreateDateColumn()
  @Index()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Helper methods
  get isRead(): boolean {
    return this.status === NotificationStatus.READ;
  }

  get isDelivered(): boolean {
    return this.status === NotificationStatus.DELIVERED || this.isRead;
  }

  get isFailed(): boolean {
    return this.status === NotificationStatus.FAILED;
  }

  get isScheduled(): boolean {
    return this.scheduledFor !== null && this.scheduledFor > new Date();
  }

  get isUrgent(): boolean {
    return this.priority === NotificationPriority.URGENT;
  }

  markAsDelivered(): void {
    this.status = NotificationStatus.DELIVERED;
    this.deliveredAt = new Date();
  }

  markAsRead(): void {
    this.status = NotificationStatus.READ;
    this.readAt = new Date();
  }

  markAsFailed(errorMessage: string): void {
    this.status = NotificationStatus.FAILED;
    this.metadata = {
      ...this.metadata,
      errorMessage,
    };
  }

  incrementRetryCount(): void {
    this.metadata = {
      ...this.metadata,
      retryCount: (this.metadata?.retryCount || 0) + 1,
    };
  }
}
