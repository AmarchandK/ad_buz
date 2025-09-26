import { DataSource } from 'typeorm';
import { config } from 'dotenv';

import { User } from './entities/user.entity';
import { Wallet } from './entities/wallet.entity';
import { Bus } from './entities/bus.entity';
import { Route } from './entities/route.entity';
import { BusStop } from './entities/bus-stop.entity';
import { Transaction } from './entities/transaction.entity';
import { Notification } from './entities/notification.entity';

config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'adbuz',
  entities: [User, Wallet, Bus, Route, BusStop, Transaction, Notification],
  migrations: ['src/database/migrations/*.ts'],
  synchronize: process.env.NODE_ENV === 'development',
  logging: process.env.NODE_ENV === 'development',
});
