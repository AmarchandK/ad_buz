import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { RoutesService } from './routes.service';
import { RoutesController } from './routes.controller';
import { Route } from '../database/entities/route.entity';
import { BusStop } from '../database/entities/bus-stop.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Route, BusStop])],
  providers: [RoutesService],
  controllers: [RoutesController],
  exports: [RoutesService],
})
export class RoutesModule {}
