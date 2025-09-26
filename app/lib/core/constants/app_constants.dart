class AppConstants {
  static const String appName = 'AdBuz';
  static const String appVersion = '1.0.0';

  // API Configuration
  static const String baseUrl = 'http://localhost:3000/api';
  static const String socketUrl = 'http://localhost:3000';

  // Firebase Configuration
  static const String firebaseProjectId = 'adbuz-app';

  // Map Configuration
  static const String googleMapsApiKey = 'YOUR_GOOGLE_MAPS_API_KEY';

  // Storage Keys
  static const String userTokenKey = 'user_token';
  static const String userDataKey = 'user_data';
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

  // Colors
  static const int primaryColorValue = 0xFFFFD700; // Gold/Yellow
  static const int secondaryColorValue = 0xFF000000; // Black
  static const int backgroundColorValue = 0xFFFFFFFF; // White
  static const int textColorValue = 0xFF333333; // Dark Gray
  static const int errorColorValue = 0xFFE53E3E; // Red
  static const int successColorValue = 0xFF38A169; // Green
}
