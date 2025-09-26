import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { BusesService } from './buses.service';
import { BusesController } from './buses.controller';
import { Bus } from '../database/entities/bus.entity';
import { Route } from '../database/entities/route.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Bus, Route])],
  providers: [BusesService],
  controllers: [BusesController],
  exports: [BusesService],
})
export class BusesModule {}
