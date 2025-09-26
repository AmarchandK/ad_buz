# AdBuz Mobile App

The passenger mobile application for AdBuz bus tracking system, built with Flutter.

## 📱 Features

- **Real-time Bus Tracking**: Live location updates and arrival predictions
- **Digital Wallet**: Seamless payments and recharge options
- **Route Planning**: Find buses and plan journeys
- **Notifications**: Bus arrival alerts and service updates
- **User Profile**: Manage personal information and preferences

## 🛠️ Tech Stack

- **Flutter 3.x+**: Cross-platform mobile development
- **BLoC Pattern**: State management with flutter_bloc
- **Google Maps**: Location services and mapping
- **Firebase**: Authentication and push notifications
- **Dio**: HTTP client for API communication
- **Hive**: Local data storage

## 🚀 Getting Started

### Prerequisites

- Flutter SDK 3.x+
- Android Studio / VS Code
- Android device or emulator
- iOS device or simulator (for iOS development)

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd ad_buz/app
   ```

2. **Install dependencies**

   ```bash
   flutter pub get
   ```

3. **Configure Firebase**

   - Create a Firebase project
   - Add Android/iOS apps to the project
   - Download configuration files:
     - `android/app/google-services.json` (Android)
     - `ios/Runner/GoogleService-Info.plist` (iOS)

4. **Update API endpoints**
   Edit `lib/core/constants/app_constants.dart`:

   ```dart
   static const String baseUrl = 'http://your-api-url/api';
   static const String socketUrl = 'http://your-api-url';
   ```

5. **Run the app**
   ```bash
   flutter run
   ```

## 📁 Project Structure

```
lib/
├── core/                   # Core functionality
│   ├── constants/         # App constants and configuration
│   ├── errors/           # Error handling
│   ├── network/          # Network configuration
│   ├── theme/            # App theme and styling
│   └── utils/            # Utility functions
├── features/             # Feature modules
│   ├── auth/            # Authentication
│   ├── home/            # Home screen and map
│   ├── wallet/          # Digital wallet
│   ├── notifications/   # Push notifications
│   ├── profile/         # User profile
│   ├── search/          # Route and stop search
│   └── settings/        # App settings
└── shared/              # Shared components
    ├── widgets/         # Reusable widgets
    ├── models/          # Data models
    └── services/        # Shared services
```

## 🎨 UI/UX Design

The app follows Material Design principles with a custom color scheme:

- **Primary Color**: Gold/Yellow (#FFD700)
- **Secondary Color**: Black (#000000)
- **Background**: White (#FFFFFF)
- **Text**: Dark Gray (#333333)

### Key Screens

- **Login**: Phone number authentication with OTP
- **Home**: Map view with nearby buses and routes
- **Wallet**: Balance display and recharge options
- **Notifications**: Alert and update management
- **Profile**: User information and preferences

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
API_BASE_URL=http://localhost:3000/api
SOCKET_URL=http://localhost:3000
GOOGLE_MAPS_API_KEY=your-google-maps-key
FIREBASE_PROJECT_ID=your-firebase-project-id
```

### Firebase Setup

1. Enable Authentication (Phone)
2. Enable Cloud Messaging
3. Configure security rules
4. Set up analytics (optional)

### Google Maps Setup

1. Create a Google Cloud project
2. Enable Maps SDK for Android/iOS
3. Generate API keys
4. Configure restrictions

## 🧪 Testing

### Unit Tests

```bash
flutter test
```

### Widget Tests

```bash
flutter test test/widget_test.dart
```

### Integration Tests

```bash
flutter drive --target=test_driver/app.dart
```

## 📱 Building for Production

### Android

```bash
# Build APK
flutter build apk --release

# Build App Bundle
flutter build appbundle --release
```

### iOS

```bash
# Build iOS app
flutter build ios --release
```

## 🔒 Security Considerations

- **API Communication**: All API calls use HTTPS
- **Data Storage**: Sensitive data encrypted with Hive
- **Authentication**: JWT tokens stored securely
- **Location Privacy**: User location data handled securely

## 📊 Performance Optimization

- **Image Caching**: Cached network images
- **State Management**: Efficient BLoC pattern implementation
- **Memory Management**: Proper disposal of resources
- **Network Optimization**: Request/response caching

## 🐛 Debugging

### Common Issues

1. **Build Errors**: Check Flutter version compatibility
2. **API Errors**: Verify backend is running and accessible
3. **Map Issues**: Ensure Google Maps API key is valid
4. **Firebase Errors**: Check configuration files

### Debug Commands

```bash
# Check Flutter doctor
flutter doctor

# Clean build
flutter clean
flutter pub get

# Verbose logging
flutter run --verbose
```

## 📈 Analytics & Monitoring

- **Firebase Analytics**: User behavior tracking
- **Crashlytics**: Crash reporting
- **Performance Monitoring**: App performance metrics

## 🚀 Deployment

### Google Play Store

1. Build release APK/AAB
2. Create store listing
3. Upload to Play Console
4. Submit for review

### Apple App Store

1. Build iOS app
2. Archive in Xcode
3. Upload to App Store Connect
4. Submit for review

## 🤝 Contributing

1. Follow Flutter/Dart style guidelines
2. Write tests for new features
3. Update documentation
4. Submit pull requests

## 📄 License

This project is licensed under the MIT License.

---

**AdBuz Mobile App** - Your journey, simplified 🚌📱
