export interface User {
  id: string;
  phoneNumber: string;
  email?: string;
  fullName?: string;
  profileImageUrl?: string;
  isVerified: boolean;
  isActive: boolean;
  userType: "student" | "regular" | "senior";
  fcmToken?: string;
  preferences?: {
    notifications: boolean;
    locationTracking: boolean;
    language: string;
  };
  wallet?: Wallet;
  createdAt: Date;
  updatedAt: Date;
}

export interface Wallet {
  id: string;
  userId: string;
  balance: number;
  currency: string;
  isActive: boolean;
  totalRecharged: number;
  totalSpent: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserDto {
  phoneNumber: string;
  email?: string;
  fullName?: string;
  userType?: "student" | "regular" | "senior";
}

export interface UpdateUserDto {
  email?: string;
  fullName?: string;
  profileImageUrl?: string;
  preferences?: {
    notifications: boolean;
    locationTracking: boolean;
    language: string;
  };
}

export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}

export interface LoginDto {
  phoneNumber: string;
  otp: string;
}

export interface SendOtpDto {
  phoneNumber: string;
}
