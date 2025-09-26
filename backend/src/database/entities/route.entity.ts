import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToMany,
  JoinTable,
  Index,
} from 'typeorm';

import { Bus } from './bus.entity';
import { BusStop } from './bus-stop.entity';

@Entity('routes')
export class Route {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  @Index()
  routeNumber: string;

  @Column()
  routeName: string;

  @Column()
  origin: string;

  @Column()
  destination: string;

  @Column({ type: 'decimal', precision: 8, scale: 2 })
  distanceKm: number;

  @Column({ type: 'int' })
  estimatedDurationMinutes: number;

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 15 })
  baseFare: number; // Base fare in INR

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 2 })
  perKmRate: number; // Rate per kilometer

  @Column({ type: 'json', nullable: true })
  schedule?: {
    weekdays: {
      startTime: string;
      endTime: string;
      frequency: number; // minutes
    };
    weekends: {
      startTime: string;
      endTime: string;
      frequency: number; // minutes
    };
  };

  @Column({ type: 'json', nullable: true })
  polyline?: {
    encoded: string;
    points: Array<{ lat: number; lng: number }>;
  };

  @Column({ type: 'json', nullable: true })
  metadata?: {
    color?: string;
    description?: string;
    amenities?: string[];
    operatingDays?: string[];
  };

  @OneToMany(() => Bus, (bus) => bus.route)
  buses: Bus[];

  @ManyToMany(() => BusStop, (stop) => stop.routes)
  @JoinTable({
    name: 'route_stops',
    joinColumn: { name: 'routeId', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'stopId', referencedColumnName: 'id' },
  })
  stops: BusStop[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Helper methods
  calculateFare(distanceKm: number): number {
    return this.baseFare + (distanceKm * this.perKmRate);
  }

  get isOperating(): boolean {
    if (!this.schedule) return true;
    
    const now = new Date();
    const dayOfWeek = now.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const currentSchedule = isWeekend ? this.schedule.weekends : this.schedule.weekdays;
    
    if (!currentSchedule) return false;
    
    const currentTime = now.toTimeString().slice(0, 5);
    return currentTime >= currentSchedule.startTime && currentTime <= currentSchedule.endTime;
  }

  getNextBusTime(): Date | null {
    if (!this.isOperating || !this.schedule) return null;
    
    const now = new Date();
    const dayOfWeek = now.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const currentSchedule = isWeekend ? this.schedule.weekends : this.schedule.weekdays;
    
    const frequencyMs = currentSchedule.frequency * 60 * 1000;
    const nextBusTime = new Date(now.getTime() + frequencyMs);
    
    return nextBusTime;
  }
}
