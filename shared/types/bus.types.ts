export interface Bus {
  id: string;
  busNumber: string;
  routeId: string;
  capacity: number;
  currentLatitude?: number;
  currentLongitude?: number;
  lastLocationUpdate?: Date;
  isActive: boolean;
  isOnRoute: boolean;
  driverName?: string;
  driverPhone?: string;
  currentPassengers: number;
  averageSpeed: number;
  metadata?: {
    lastStopId?: string;
    nextStopId?: string;
    estimatedArrival?: Date;
    routeProgress?: number;
  };
  route?: Route;
  createdAt: Date;
  updatedAt: Date;
}

export interface Route {
  id: string;
  routeNumber: string;
  routeName: string;
  origin: string;
  destination: string;
  distanceKm: number;
  estimatedDurationMinutes: number;
  isActive: boolean;
  baseFare: number;
  perKmRate: number;
  schedule?: {
    weekdays: {
      startTime: string;
      endTime: string;
      frequency: number;
    };
    weekends: {
      startTime: string;
      endTime: string;
      frequency: number;
    };
  };
  polyline?: {
    encoded: string;
    points: Array<{ lat: number; lng: number }>;
  };
  metadata?: {
    color?: string;
    description?: string;
    amenities?: string[];
    operatingDays?: string[];
  };
  stops?: BusStop[];
  buses?: Bus[];
  createdAt: Date;
  updatedAt: Date;
}

export interface BusStop {
  id: string;
  stopName: string;
  latitude: number;
  longitude: number;
  address?: string;
  landmarks?: string;
  isActive: boolean;
  amenities?: {
    shelter: boolean;
    seating: boolean;
    lighting: boolean;
    accessibility: boolean;
    realTimeDisplay: boolean;
  };
  metadata?: {
    stopCode?: string;
    zone?: string;
    district?: string;
    pincode?: string;
    nearbyPlaces?: string[];
  };
  routes?: Route[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateBusDto {
  busNumber: string;
  routeId: string;
  capacity: number;
  driverName?: string;
  driverPhone?: string;
}

export interface UpdateBusDto {
  busNumber?: string;
  routeId?: string;
  capacity?: number;
  driverName?: string;
  driverPhone?: string;
  isActive?: boolean;
}

export interface UpdateBusLocationDto {
  latitude: number;
  longitude: number;
}

export interface CreateRouteDto {
  routeNumber: string;
  routeName: string;
  origin: string;
  destination: string;
  distanceKm: number;
  estimatedDurationMinutes: number;
  baseFare: number;
  perKmRate: number;
  schedule?: {
    weekdays: {
      startTime: string;
      endTime: string;
      frequency: number;
    };
    weekends: {
      startTime: string;
      endTime: string;
      frequency: number;
    };
  };
  polyline?: {
    encoded: string;
    points: Array<{ lat: number; lng: number }>;
  };
  metadata?: {
    color?: string;
    description?: string;
    amenities?: string[];
    operatingDays?: string[];
  };
}

export interface CreateBusStopDto {
  stopName: string;
  latitude: number;
  longitude: number;
  address?: string;
  landmarks?: string;
  amenities?: {
    shelter: boolean;
    seating: boolean;
    lighting: boolean;
    accessibility: boolean;
    realTimeDisplay: boolean;
  };
  metadata?: {
    stopCode?: string;
    zone?: string;
    district?: string;
    pincode?: string;
    nearbyPlaces?: string[];
  };
}
