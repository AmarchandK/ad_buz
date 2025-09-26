import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany,
  Index,
} from 'typeorm';

import { Route } from './route.entity';

@Entity('bus_stops')
export class BusStop {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  @Index()
  stopName: string;

  @Column({ type: 'decimal', precision: 10, scale: 8 })
  @Index()
  latitude: number;

  @Column({ type: 'decimal', precision: 11, scale: 8 })
  @Index()
  longitude: number;

  @Column({ type: 'text', nullable: true })
  address?: string;

  @Column({ type: 'text', nullable: true })
  landmarks?: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'json', nullable: true })
  amenities?: {
    shelter: boolean;
    seating: boolean;
    lighting: boolean;
    accessibility: boolean;
    realTimeDisplay: boolean;
  };

  @Column({ type: 'json', nullable: true })
  metadata?: {
    stopCode?: string;
    zone?: string;
    district?: string;
    pincode?: string;
    nearbyPlaces?: string[];
  };

  @ManyToMany(() => Route, (route) => route.stops)
  routes: Route[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  // Helper methods
  get hasShelter(): boolean {
    return this.amenities?.shelter || false;
  }

  get isAccessible(): boolean {
    return this.amenities?.accessibility || false;
  }

  get hasRealTimeDisplay(): boolean {
    return this.amenities?.realTimeDisplay || false;
  }

  // Calculate distance from a given point (in kilometers)
  calculateDistance(lat: number, lng: number): number {
    const R = 6371; // Earth's radius in kilometers
    const dLat = this.toRadians(lat - this.latitude);
    const dLng = this.toRadians(lng - this.longitude);
    
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRadians(this.latitude)) * Math.cos(this.toRadians(lat)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private toRadians(degrees: number): number {
    return degrees * (Math.PI / 180);
  }
}
