import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { BusStop } from '../database/entities/bus-stop.entity';

@Injectable()
export class StopsService {
  constructor(
    @InjectRepository(BusStop)
    private busStopRepository: Repository<BusStop>,
  ) {}

  async findAll(): Promise<BusStop[]> {
    return this.busStopRepository.find({
      where: { isActive: true },
      relations: ['routes'],
    });
  }

  async findById(id: string): Promise<BusStop> {
    const stop = await this.busStopRepository.findOne({
      where: { id },
      relations: ['routes'],
    });

    if (!stop) {
      throw new NotFoundException('Bus stop not found');
    }

    return stop;
  }

  async findNearby(
    latitude: number,
    longitude: number,
    radiusKm: number = 1,
  ): Promise<BusStop[]> {
    const stops = await this.busStopRepository.find({
      where: { isActive: true },
      relations: ['routes'],
    });

    return stops.filter(stop => {
      const distance = stop.calculateDistance(latitude, longitude);
      return distance <= radiusKm;
    });
  }

  async create(createStopDto: any): Promise<BusStop> {
    const stop = this.busStopRepository.create(createStopDto);
    return this.busStopRepository.save(stop);
  }

  async update(id: string, updateStopDto: any): Promise<BusStop> {
    const stop = await this.findById(id);
    Object.assign(stop, updateStopDto);
    return this.busStopRepository.save(stop);
  }

  async remove(id: string): Promise<void> {
    const stop = await this.findById(id);
    stop.isActive = false;
    await this.busStopRepository.save(stop);
  }

  async search(query: string): Promise<BusStop[]> {
    return this.busStopRepository
      .createQueryBuilder('stop')
      .where('stop.stopName ILIKE :query', { query: `%${query}%` })
      .orWhere('stop.address ILIKE :query', { query: `%${query}%` })
      .orWhere('stop.landmarks ILIKE :query', { query: `%${query}%` })
      .andWhere('stop.isActive = :isActive', { isActive: true })
      .getMany();
  }
}
