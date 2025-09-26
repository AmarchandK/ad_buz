import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
  JoinColumn,
  Index,
} from 'typeorm';

import { Route } from './route.entity';
import { Transaction } from './transaction.entity';

@Entity('buses')
export class Bus {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  @Index()
  busNumber: string;

  @Column({ type: 'uuid' })
  routeId: string;

  @Column()
  capacity: number;

  @Column({ type: 'decimal', precision: 10, scale: 8, nullable: true })
  currentLatitude?: number;

  @Column({ type: 'decimal', precision: 11, scale: 8, nullable: true })
  currentLongitude?: number;

  @Column({ type: 'timestamp', nullable: true })
  lastLocationUpdate?: Date;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: false })
  isOnRoute: boolean;

  @Column({ nullable: true })
  driverName?: string;

  @Column({ nullable: true })
  driverPhone?: string;

  @Column({ type: 'int', default: 0 })
  currentPassengers: number;

  @Column({ type: 'decimal', precision: 5, scale: 2, default: 0 })
  averageSpeed: number; // km/h

  @Column({ type: 'json', nullable: true })
  metadata?: {
    lastStopId?: string;
    nextStopId?: string;
    estimatedArrival?: Date;
    routeProgress?: number; // percentage
  };

  @ManyToOne(() => Route, (route) => route.buses)
  @JoinColumn({ name: 'routeId' })
  route: Route;

  @OneToMany(() => Transaction, (transaction) => transaction.bus)
  transactions: Transaction[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Helper methods
  get isLocationStale(): boolean {
    if (!this.lastLocationUpdate) return true;
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    return this.lastLocationUpdate < fiveMinutesAgo;
  }

  get occupancyPercentage(): number {
    return (this.currentPassengers / this.capacity) * 100;
  }

  get isFull(): boolean {
    return this.currentPassengers >= this.capacity;
  }

  updateLocation(latitude: number, longitude: number): void {
    this.currentLatitude = latitude;
    this.currentLongitude = longitude;
    this.lastLocationUpdate = new Date();
  }
}
