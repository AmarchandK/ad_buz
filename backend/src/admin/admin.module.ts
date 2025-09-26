import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { User } from '../database/entities/user.entity';
import { Bus } from '../database/entities/bus.entity';
import { Route } from '../database/entities/route.entity';
import { BusStop } from '../database/entities/bus-stop.entity';
import { Transaction } from '../database/entities/transaction.entity';
import { Notification } from '../database/entities/notification.entity';
import { Wallet } from '../database/entities/wallet.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      Bus,
      Route,
      BusStop,
      Transaction,
      Notification,
      Wallet,
    ]),
  ],
  providers: [AdminService],
  controllers: [AdminController],
  exports: [AdminService],
})
export class AdminModule {}
