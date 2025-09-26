import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';

import { User } from '../database/entities/user.entity';
import { Bus } from '../database/entities/bus.entity';
import { Route } from '../database/entities/route.entity';
import { BusStop } from '../database/entities/bus-stop.entity';
import { Transaction } from '../database/entities/transaction.entity';
import { Notification } from '../database/entities/notification.entity';
import { Wallet } from '../database/entities/wallet.entity';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Bus)
    private busRepository: Repository<Bus>,
    @InjectRepository(Route)
    private routeRepository: Repository<Route>,
    @InjectRepository(BusStop)
    private busStopRepository: Repository<BusStop>,
    @InjectRepository(Transaction)
    private transactionRepository: Repository<Transaction>,
    @InjectRepository(Notification)
    private notificationRepository: Repository<Notification>,
    @InjectRepository(Wallet)
    private walletRepository: Repository<Wallet>,
  ) {}

  async getDashboardStats(): Promise<{
    totalUsers: number;
    activeUsers: number;
    totalBuses: number;
    activeBuses: number;
    totalRoutes: number;
    totalStops: number;
    totalRevenue: number;
    todayRevenue: number;
    totalTransactions: number;
    todayTransactions: number;
  }> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [
      totalUsers,
      activeUsers,
      totalBuses,
      activeBuses,
      totalRoutes,
      totalStops,
      totalRevenueResult,
      todayRevenueResult,
      totalTransactions,
      todayTransactions,
    ] = await Promise.all([
      this.userRepository.count(),
      this.userRepository.count({ where: { isActive: true } }),
      this.busRepository.count(),
      this.busRepository.count({ where: { isActive: true } }),
      this.routeRepository.count({ where: { isActive: true } }),
      this.busStopRepository.count({ where: { isActive: true } }),
      this.transactionRepository
        .createQueryBuilder('transaction')
        .select('SUM(transaction.amount)', 'total')
        .where('transaction.status = :status', { status: 'completed' })
        .getRawOne(),
      this.transactionRepository
        .createQueryBuilder('transaction')
        .select('SUM(transaction.amount)', 'total')
        .where('transaction.status = :status', { status: 'completed' })
        .andWhere('transaction.createdAt BETWEEN :start AND :end', {
          start: today,
          end: tomorrow,
        })
        .getRawOne(),
      this.transactionRepository.count({ where: { status: 'completed' as any } }),
      this.transactionRepository.count({
        where: {
          status: 'completed' as any,
          createdAt: Between(today, tomorrow),
        },
      }),
    ]);

    return {
      totalUsers,
      activeUsers,
      totalBuses,
      activeBuses,
      totalRoutes,
      totalStops,
      totalRevenue: parseFloat(totalRevenueResult?.total || '0'),
      todayRevenue: parseFloat(todayRevenueResult?.total || '0'),
      totalTransactions,
      todayTransactions,
    };
  }

  async getUserAnalytics(): Promise<{
    newUsersToday: number;
    newUsersThisWeek: number;
    newUsersThisMonth: number;
    userGrowthRate: number;
  }> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);

    const monthAgo = new Date(today);
    monthAgo.setMonth(monthAgo.getMonth() - 1);

    const [
      newUsersToday,
      newUsersThisWeek,
      newUsersThisMonth,
      totalUsers,
    ] = await Promise.all([
      this.userRepository.count({
        where: { createdAt: Between(today, tomorrow) },
      }),
      this.userRepository.count({
        where: { createdAt: Between(weekAgo, tomorrow) },
      }),
      this.userRepository.count({
        where: { createdAt: Between(monthAgo, tomorrow) },
      }),
      this.userRepository.count(),
    ]);

    const userGrowthRate = totalUsers > 0 ? (newUsersThisMonth / totalUsers) * 100 : 0;

    return {
      newUsersToday,
      newUsersThisWeek,
      newUsersThisMonth,
      userGrowthRate,
    };
  }

  async getRevenueAnalytics(): Promise<{
    dailyRevenue: Array<{ date: string; revenue: number }>;
    monthlyRevenue: Array<{ month: string; revenue: number }>;
    topRevenueSources: Array<{ source: string; revenue: number }>;
  }> {
    // Get last 30 days revenue
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const dailyRevenueData = await this.transactionRepository
      .createQueryBuilder('transaction')
      .select('DATE(transaction.createdAt)', 'date')
      .addSelect('SUM(transaction.amount)', 'revenue')
      .where('transaction.status = :status', { status: 'completed' })
      .andWhere('transaction.createdAt >= :startDate', { startDate: thirtyDaysAgo })
      .groupBy('DATE(transaction.createdAt)')
      .orderBy('date', 'ASC')
      .getRawMany();

    const dailyRevenue = dailyRevenueData.map(item => ({
      date: item.date,
      revenue: parseFloat(item.revenue || '0'),
    }));

    // Get last 12 months revenue
    const twelveMonthsAgo = new Date();
    twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 12);

    const monthlyRevenueData = await this.transactionRepository
      .createQueryBuilder('transaction')
      .select('DATE_TRUNC(\'month\', transaction.createdAt)', 'month')
      .addSelect('SUM(transaction.amount)', 'revenue')
      .where('transaction.status = :status', { status: 'completed' })
      .andWhere('transaction.createdAt >= :startDate', { startDate: twelveMonthsAgo })
      .groupBy('DATE_TRUNC(\'month\', transaction.createdAt)')
      .orderBy('month', 'ASC')
      .getRawMany();

    const monthlyRevenue = monthlyRevenueData.map(item => ({
      month: item.month,
      revenue: parseFloat(item.revenue || '0'),
    }));

    // Get top revenue sources (by transaction type)
    const topRevenueSourcesData = await this.transactionRepository
      .createQueryBuilder('transaction')
      .select('transaction.type', 'source')
      .addSelect('SUM(transaction.amount)', 'revenue')
      .where('transaction.status = :status', { status: 'completed' })
      .groupBy('transaction.type')
      .orderBy('revenue', 'DESC')
      .getRawMany();

    const topRevenueSources = topRevenueSourcesData.map(item => ({
      source: item.source,
      revenue: parseFloat(item.revenue || '0'),
    }));

    return {
      dailyRevenue,
      monthlyRevenue,
      topRevenueSources,
    };
  }

  async getSystemHealth(): Promise<{
    databaseStatus: string;
    redisStatus: string;
    externalServices: Array<{ service: string; status: string }>;
    lastBackup: Date;
    systemUptime: number;
  }> {
    // In a real implementation, you would check actual service health
    return {
      databaseStatus: 'healthy',
      redisStatus: 'healthy',
      externalServices: [
        { service: 'Firebase', status: 'healthy' },
        { service: 'Google Maps', status: 'healthy' },
        { service: 'Payment Gateway', status: 'healthy' },
        { service: 'SMS Service', status: 'healthy' },
      ],
      lastBackup: new Date(),
      systemUptime: process.uptime(),
    };
  }

  async getAllUsers(page: number = 1, limit: number = 10): Promise<{
    users: User[];
    total: number;
    page: number;
    limit: number;
  }> {
    const [users, total] = await this.userRepository.findAndCount({
      relations: ['wallet'],
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return {
      users,
      total,
      page,
      limit,
    };
  }

  async getAllTransactions(page: number = 1, limit: number = 10): Promise<{
    transactions: Transaction[];
    total: number;
    page: number;
    limit: number;
  }> {
    const [transactions, total] = await this.transactionRepository.findAndCount({
      relations: ['user', 'wallet', 'bus'],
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
}
