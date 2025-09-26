import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Route } from '../database/entities/route.entity';
import { BusStop } from '../database/entities/bus-stop.entity';

@Injectable()
export class RoutesService {
  constructor(
    @InjectRepository(Route)
    private routeRepository: Repository<Route>,
    @InjectRepository(BusStop)
    private busStopRepository: Repository<BusStop>,
  ) {}

  async findAll(): Promise<Route[]> {
    return this.routeRepository.find({
      where: { isActive: true },
      relations: ['stops', 'buses'],
    });
  }

  async findById(id: string): Promise<Route> {
    const route = await this.routeRepository.findOne({
      where: { id },
      relations: ['stops', 'buses'],
    });

    if (!route) {
      throw new NotFoundException('Route not found');
    }

    return route;
  }

  async findByNumber(routeNumber: string): Promise<Route> {
    const route = await this.routeRepository.findOne({
      where: { routeNumber },
      relations: ['stops', 'buses'],
    });

    if (!route) {
      throw new NotFoundException('Route not found');
    }

    return route;
  }

  async create(createRouteDto: any): Promise<Route> {
    const route = this.routeRepository.create(createRouteDto);
    return this.routeRepository.save(route);
  }

  async update(id: string, updateRouteDto: any): Promise<Route> {
    const route = await this.findById(id);
    Object.assign(route, updateRouteDto);
    return this.routeRepository.save(route);
  }

  async remove(id: string): Promise<void> {
    const route = await this.findById(id);
    route.isActive = false;
    await this.routeRepository.save(route);
  }

  async addStop(routeId: string, stopId: string): Promise<Route> {
    const route = await this.findById(routeId);
    const stop = await this.busStopRepository.findOne({
      where: { id: stopId },
    });

    if (!stop) {
      throw new NotFoundException('Bus stop not found');
    }

    if (!route.stops) {
      route.stops = [];
    }

    // Check if stop is already added
    const existingStop = route.stops.find(s => s.id === stopId);
    if (!existingStop) {
      route.stops.push(stop);
      await this.routeRepository.save(route);
    }

    return this.findById(routeId);
  }

  async removeStop(routeId: string, stopId: string): Promise<Route> {
    const route = await this.findById(routeId);
    
    if (route.stops) {
      route.stops = route.stops.filter(stop => stop.id !== stopId);
      await this.routeRepository.save(route);
    }

    return this.findById(routeId);
  }

  async calculateFare(routeId: string, distanceKm: number): Promise<number> {
    const route = await this.findById(routeId);
    return route.calculateFare(distanceKm);
  }

  async getNextBusTime(routeId: string): Promise<Date | null> {
    const route = await this.findById(routeId);
    return route.getNextBusTime();
  }
}
