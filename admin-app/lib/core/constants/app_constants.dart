class AppConstants {
  static const String appName = 'AdBuz';
  static const String adminAppName = 'AdBuz Admin';
  static const String appVersion = '1.0.0';

  // API Configuration
  static const String baseUrl = 'http://localhost:3000/api';
  static const String socketUrl = 'http://localhost:3000';

  // Firebase Configuration
  static const String firebaseProjectId = 'adbuz-admin';

  // Map Configuration
  static const String googleMapsApiKey = 'YOUR_GOOGLE_MAPS_API_KEY';

  // Storage Keys
  static const String adminTokenKey = 'admin_token';
  static const String adminDataKey = 'admin_data';
  static const String isFirstLaunchKey = 'is_first_launch';

  // Animation Durations
  static const Duration shortAnimation = Duration(milliseconds: 200);
  static const Duration mediumAnimation = Duration(milliseconds: 300);
  static const Duration longAnimation = Duration(milliseconds: 500);

  // UI Constants
  static const double defaultPadding = 16.0;
  static const double smallPadding = 8.0;
  static const double largePadding = 24.0;
  static const double borderRadius = 12.0;
  static const double cardElevation = 2.0;

  // Admin specific colors
  static const int primaryColorValue = 0xFF2563EB; // Blue
  static const int secondaryColorValue = 0xFF1E40AF; // Dark Blue
  static const int backgroundColorValue = 0xFFF8FAFC; // Light Gray
  static const int textColorValue = 0xFF1E293B; // Dark Gray
  static const int errorColorValue = 0xFFDC2626; // Red
  static const int successColorValue = 0xFF059669; // Green
  static const int warningColorValue = 0xFFD97706; // Orange

  // Dashboard colors
  static const int cardColorValue = 0xFFFFFFFF; // White
  static const int borderColorValue = 0xFFE2E8F0; // Light Border
}
