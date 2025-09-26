import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Bus } from '../database/entities/bus.entity';
import { Route } from '../database/entities/route.entity';

@Injectable()
export class BusesService {
  constructor(
    @InjectRepository(Bus)
    private busRepository: Repository<Bus>,
    @InjectRepository(Route)
    private routeRepository: Repository<Route>,
  ) {}

  async findAll(): Promise<Bus[]> {
    return this.busRepository.find({
      relations: ['route'],
      where: { isActive: true },
    });
  }

  async findById(id: string): Promise<Bus> {
    const bus = await this.busRepository.findOne({
      where: { id },
      relations: ['route'],
    });

    if (!bus) {
      throw new NotFoundException('Bus not found');
    }

    return bus;
  }

  async findByRoute(routeId: string): Promise<Bus[]> {
    return this.busRepository.find({
      where: { routeId, isActive: true },
      relations: ['route'],
    });
  }

  async findNearby(latitude: number, longitude: number, radiusKm: number = 5): Promise<Bus[]> {
    // This is a simplified implementation
    // In production, use PostGIS for proper geographic queries
    const buses = await this.busRepository.find({
      where: { isActive: true },
      relations: ['route'],
    });

    return buses.filter(bus => {
      if (!bus.currentLatitude || !bus.currentLongitude) return false;
      
      const distance = this.calculateDistance(
        latitude,
        longitude,
        bus.currentLatitude,
        bus.currentLongitude
      );
      
      return distance <= radiusKm;
    });
  }

  async updateLocation(
    id: string,
    latitude: number,
    longitude: number,
  ): Promise<Bus> {
    const bus = await this.findById(id);
    bus.updateLocation(latitude, longitude);
    return this.busRepository.save(bus);
  }

  async create(createBusDto: any): Promise<Bus> {
    const route = await this.routeRepository.findOne({
      where: { id: createBusDto.routeId },
    });

    if (!route) {
      throw new NotFoundException('Route not found');
    }

    const bus = this.busRepository.create(createBusDto);
    return this.busRepository.save(bus);
  }

  async update(id: string, updateBusDto: any): Promise<Bus> {
    const bus = await this.findById(id);
    Object.assign(bus, updateBusDto);
    return this.busRepository.save(bus);
  }

  async remove(id: string): Promise<void> {
    const bus = await this.findById(id);
    bus.isActive = false;
    await this.busRepository.save(bus);
  }

  private calculateDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number,
  ): number {
    const R = 6371; // Earth's radius in kilometers
    const dLat = this.toRadians(lat2 - lat1);
    const dLon = this.toRadians(lon2 - lon1);
    
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(lat1)) * Math.cos(this.toRadians(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }
}
