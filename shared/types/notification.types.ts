export enum NotificationType {
  BUS_ARRIVAL = "bus_arrival",
  ROUTE_UPDATE = "route_update",
  WALLET_LOW_BALANCE = "wallet_low_balance",
  PAYMENT_SUCCESS = "payment_success",
  PAYMENT_FAILED = "payment_failed",
  SERVICE_ANNOUNCEMENT = "service_announcement",
  PROMOTION = "promotion",
  SYSTEM_MAINTENANCE = "system_maintenance",
}

export enum NotificationPriority {
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high",
  URGENT = "urgent",
}

export enum NotificationStatus {
  SENT = "sent",
  DELIVERED = "delivered",
  READ = "read",
  FAILED = "failed",
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  priority: NotificationPriority;
  status: NotificationStatus;
  title: string;
  message: string;
  data?: {
    routeId?: string;
    busId?: string;
    stopId?: string;
    amount?: number;
    transactionId?: string;
    actionUrl?: string;
    deepLink?: string;
  };
  scheduledFor?: Date;
  sentAt?: Date;
  deliveredAt?: Date;
  readAt?: Date;
  metadata?: {
    fcmMessageId?: string;
    smsId?: string;
    emailId?: string;
    retryCount?: number;
    errorMessage?: string;
  };
  user?: User;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateNotificationDto {
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  priority?: NotificationPriority;
  data?: {
    routeId?: string;
    busId?: string;
    stopId?: string;
    amount?: number;
    transactionId?: string;
    actionUrl?: string;
    deepLink?: string;
  };
  scheduledFor?: Date;
}

export interface NotificationResponse {
  notifications: Notification[];
  total: number;
  page: number;
  limit: number;
}

export interface UnreadCountResponse {
  unreadCount: number;
}

// Import types from other files
import { User } from "./user.types";
