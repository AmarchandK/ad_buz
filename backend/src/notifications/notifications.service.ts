import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Notification, NotificationType, NotificationPriority } from '../database/entities/notification.entity';
import { User } from '../database/entities/user.entity';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectRepository(Notification)
    private notificationRepository: Repository<Notification>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async getUserNotifications(
    userId: string,
    page: number = 1,
    limit: number = 20,
  ): Promise<{
    notifications: Notification[];
    total: number;
    page: number;
    limit: number;
  }> {
    const [notifications, total] = await this.notificationRepository.findAndCount({
      where: { userId },
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return {
      notifications,
      total,
      page,
      limit,
    };
  }

  async markAsRead(notificationId: string, userId: string): Promise<Notification> {
    const notification = await this.notificationRepository.findOne({
      where: { id: notificationId, userId },
    });

    if (!notification) {
      throw new NotFoundException('Notification not found');
    }

    notification.markAsRead();
    return this.notificationRepository.save(notification);
  }

  async markAllAsRead(userId: string): Promise<void> {
    await this.notificationRepository.update(
      { userId, status: 'delivered' as any },
      { status: 'read' as any, readAt: new Date() },
    );
  }

  async createNotification(
    userId: string,
    type: NotificationType,
    title: string,
    message: string,
    priority: NotificationPriority = NotificationPriority.MEDIUM,
    data?: any,
  ): Promise<Notification> {
    const notification = this.notificationRepository.create({
      userId,
      type,
      priority,
      title,
      message,
      data,
      status: 'sent' as any,
      sentAt: new Date(),
    });

    return this.notificationRepository.save(notification);
  }

  async sendBusArrivalNotification(
    userId: string,
    busId: string,
    routeId: string,
    stopId: string,
    estimatedArrival: Date,
  ): Promise<Notification> {
    return this.createNotification(
      userId,
      NotificationType.BUS_ARRIVAL,
      'Bus Arrival Alert',
      `Your bus is arriving in 5 minutes at the stop.`,
      NotificationPriority.HIGH,
      {
        busId,
        routeId,
        stopId,
        estimatedArrival: estimatedArrival.toISOString(),
      },
    );
  }

  async sendRouteUpdateNotification(
    userId: string,
    routeId: string,
    message: string,
  ): Promise<Notification> {
    return this.createNotification(
      userId,
      NotificationType.ROUTE_UPDATE,
      'Route Update',
      message,
      NotificationPriority.MEDIUM,
      { routeId },
    );
  }

  async sendWalletLowBalanceNotification(
    userId: string,
    currentBalance: number,
  ): Promise<Notification> {
    return this.createNotification(
      userId,
      NotificationType.WALLET_LOW_BALANCE,
      'Low Wallet Balance',
      `Your wallet balance is ₹${currentBalance}. Please recharge to continue using the service.`,
      NotificationPriority.MEDIUM,
      { currentBalance },
    );
  }

  async sendPaymentSuccessNotification(
    userId: string,
    amount: number,
    transactionId: string,
  ): Promise<Notification> {
    return this.createNotification(
      userId,
      NotificationType.PAYMENT_SUCCESS,
      'Payment Successful',
      `Payment of ₹${amount} has been processed successfully.`,
      NotificationPriority.LOW,
      { amount, transactionId },
    );
  }

  async sendPaymentFailedNotification(
    userId: string,
    amount: number,
    reason: string,
  ): Promise<Notification> {
    return this.createNotification(
      userId,
      NotificationType.PAYMENT_FAILED,
      'Payment Failed',
      `Payment of ₹${amount} failed. Reason: ${reason}`,
      NotificationPriority.HIGH,
      { amount, reason },
    );
  }

  async sendServiceAnnouncement(
    userId: string,
    title: string,
    message: string,
  ): Promise<Notification> {
    return this.createNotification(
      userId,
      NotificationType.SERVICE_ANNOUNCEMENT,
      title,
      message,
      NotificationPriority.MEDIUM,
    );
  }

  async sendPromotionNotification(
    userId: string,
    title: string,
    message: string,
    actionUrl?: string,
  ): Promise<Notification> {
    return this.createNotification(
      userId,
      NotificationType.PROMOTION,
      title,
      message,
      NotificationPriority.LOW,
      { actionUrl },
    );
  }

  async getUnreadCount(userId: string): Promise<number> {
    return this.notificationRepository.count({
      where: { userId, status: 'delivered' as any },
    });
  }

  async deleteNotification(notificationId: string, userId: string): Promise<void> {
    const result = await this.notificationRepository.delete({
      id: notificationId,
      userId,
    });

    if (result.affected === 0) {
      throw new NotFoundException('Notification not found');
    }
  }
}
