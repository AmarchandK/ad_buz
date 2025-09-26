export enum TransactionType {
  RECHARGE = "recharge",
  PAYMENT = "payment",
  REFUND = "refund",
  CASHBACK = "cashback",
  PENALTY = "penalty",
}

export enum TransactionStatus {
  PENDING = "pending",
  COMPLETED = "completed",
  FAILED = "failed",
  CANCELLED = "cancelled",
}

export enum PaymentMethod {
  WALLET = "wallet",
  UPI = "upi",
  CARD = "card",
  NET_BANKING = "net_banking",
  CASH = "cash",
}

export interface Transaction {
  id: string;
  userId: string;
  walletId: string;
  busId?: string;
  type: TransactionType;
  status: TransactionStatus;
  amount: number;
  balanceBefore?: number;
  balanceAfter?: number;
  currency: string;
  paymentMethod?: PaymentMethod;
  paymentGatewayTransactionId?: string;
  description?: string;
  metadata?: {
    routeId?: string;
    stopId?: string;
    distance?: number;
    fare?: number;
    discount?: number;
    cashback?: number;
    paymentGatewayResponse?: any;
  };
  failureReason?: string;
  user?: User;
  wallet?: Wallet;
  bus?: Bus;
  createdAt: Date;
  updatedAt: Date;
}

export interface RechargeWalletDto {
  amount: number;
  paymentMethod: string;
  paymentGatewayTransactionId?: string;
}

export interface MakePaymentDto {
  amount: number;
  busId?: string;
  routeId?: string;
  stopId?: string;
}

export interface ProcessRefundDto {
  reason: string;
}

export interface TransactionResponse {
  transactions: Transaction[];
  total: number;
  page: number;
  limit: number;
}

// Import types from other files
import { User } from "./user.types";
import { Wallet } from "./user.types";
import { Bus } from "./bus.types";
