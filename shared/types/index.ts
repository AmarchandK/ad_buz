// Export all types from a single entry point
export * from "./user.types";
export * from "./bus.types";
export * from "./transaction.types";
export * from "./notification.types";
export * from "./admin.types";

// Common API types
export interface PaginationQuery {
  page?: number;
  limit?: number;
}

export interface LocationQuery {
  latitude: number;
  longitude: number;
  radius?: number;
}

export interface SearchQuery {
  q: string;
}

// Environment types
export interface DatabaseConfig {
  host: string;
  port: number;
  username: string;
  password: string;
  database: string;
}

export interface RedisConfig {
  host: string;
  port: number;
  password?: string;
}

export interface JwtConfig {
  secret: string;
  expiresIn: string;
}

export interface FirebaseConfig {
  projectId: string;
  privateKey: string;
  clientEmail: string;
}

export interface AppConfig {
  port: number;
  nodeEnv: string;
  corsOrigin: string;
  database: DatabaseConfig;
  redis: RedisConfig;
  jwt: JwtConfig;
  firebase: FirebaseConfig;
}
