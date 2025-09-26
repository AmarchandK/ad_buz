import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { StopsService } from './stops.service';
import { StopsController } from './stops.controller';
import { BusStop } from '../database/entities/bus-stop.entity';

@Module({
  imports: [TypeOrmModule.forFeature([BusStop])],
  providers: [StopsService],
  controllers: [StopsController],
  exports: [StopsService],
})
export class StopsModule {}
