export interface DashboardStats {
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
}

export interface UserAnalytics {
  newUsersToday: number;
  newUsersThisWeek: number;
  newUsersThisMonth: number;
  userGrowthRate: number;
}

export interface RevenueAnalytics {
  dailyRevenue: Array<{ date: string; revenue: number }>;
  monthlyRevenue: Array<{ month: string; revenue: number }>;
  topRevenueSources: Array<{ source: string; revenue: number }>;
}

export interface SystemHealth {
  databaseStatus: string;
  redisStatus: string;
  externalServices: Array<{ service: string; status: string }>;
  lastBackup: Date;
  systemUptime: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
}

export interface ErrorResponse {
  success: false;
  error: string;
  message: string;
  statusCode: number;
  timestamp: string;
  path: string;
  method: string;
}
