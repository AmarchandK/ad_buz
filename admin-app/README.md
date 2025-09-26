# AdBuz Admin App

The administrative mobile application for AdBuz bus tracking system, built with Flutter for transport managers and administrators.

## 📱 Features

- **Dashboard**: Comprehensive analytics and system overview
- **Bus Management**: Track and manage fleet operations
- **Route Management**: Create and modify bus routes
- **User Management**: Monitor and manage user accounts
- **Analytics**: Revenue and usage insights
- **System Monitoring**: Real-time system health status

## 🛠️ Tech Stack

- **Flutter 3.x+**: Cross-platform mobile development
- **BLoC Pattern**: State management with flutter_bloc
- **Data Tables**: Advanced data visualization
- **Charts**: Revenue and analytics visualization
- **Firebase**: Authentication and push notifications
- **Dio**: HTTP client for API communication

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
   cd ad_buz/admin-app
   ```

2. **Install dependencies**

   ```bash
   flutter pub get
   ```

3. **Configure Firebase**

   - Create a Firebase project for admin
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
│   ├── auth/            # Admin authentication
│   ├── dashboard/       # Analytics dashboard
│   ├── bus_management/  # Bus fleet management
│   ├── route_management/# Route management
│   ├── user_management/ # User account management
│   ├── analytics/       # Advanced analytics
│   └── settings/        # Admin settings
└── shared/              # Shared components
    ├── widgets/         # Reusable widgets
    ├── models/          # Data models
    └── services/        # Shared services
```

## 🎨 UI/UX Design

The admin app uses a professional blue color scheme:

- **Primary Color**: Blue (#2563EB)
- **Secondary Color**: Dark Blue (#1E40AF)
- **Background**: Light Gray (#F8FAFC)
- **Text**: Dark Gray (#1E293B)
- **Success**: Green (#059669)
- **Warning**: Orange (#D97706)
- **Error**: Red (#DC2626)

### Key Screens

- **Login**: Admin authentication
- **Dashboard**: System overview and key metrics
- **Bus Management**: Fleet tracking and management
- **Route Management**: Route creation and modification
- **User Management**: User account administration
- **Analytics**: Revenue and usage insights

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
API_BASE_URL=http://localhost:3000/api
SOCKET_URL=http://localhost:3000
FIREBASE_PROJECT_ID=your-firebase-project-id
```

### Firebase Setup

1. Enable Authentication (Email/Password)
2. Enable Cloud Messaging
3. Configure security rules for admin access
4. Set up analytics (optional)

## 📊 Dashboard Features

### System Overview

- Total users and active users
- Bus fleet status
- Route information
- Revenue metrics
- Transaction statistics

### Real-time Monitoring

- System health status
- API server status
- Database connectivity
- External service status

### Quick Actions

- Add new bus
- Create route
- Manage users
- View reports
- Send notifications
- System settings

## 🚌 Bus Management

### Fleet Overview

- Active buses count
- Bus locations on map
- Driver assignments
- Capacity utilization

### Bus Operations

- Add new bus to fleet
- Update bus information
- Assign drivers
- Track bus locations
- Monitor performance

## 🛣️ Route Management

### Route Operations

- Create new routes
- Modify existing routes
- Add/remove bus stops
- Set schedules
- Configure fares

### Route Analytics

- Route popularity
- Revenue per route
- Performance metrics
- User feedback

## 👥 User Management

### User Administration

- View all users
- User account status
- Wallet management
- Transaction history
- Support tickets

### User Analytics

- User growth trends
- Activity patterns
- Geographic distribution
- Usage statistics

## 📈 Analytics & Reporting

### Revenue Analytics

- Daily/monthly revenue
- Revenue by source
- Payment method analysis
- Growth trends

### Usage Analytics

- User engagement
- Route popularity
- Peak usage times
- Geographic insights

### Performance Metrics

- System uptime
- Response times
- Error rates
- User satisfaction

## 🔒 Security & Access Control

### Admin Authentication

- Email/password login
- JWT token management
- Session management
- Role-based access

### Data Security

- Encrypted API communication
- Secure data storage
- Audit logging
- Access monitoring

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

## 🔧 Admin Configuration

### Initial Setup

1. Create admin account
2. Configure system settings
3. Set up routes and buses
4. Configure payment gateways
5. Set up notifications

### System Settings

- API endpoints
- Database configuration
- External service keys
- Notification settings
- Security policies

## 📊 Monitoring & Alerts

### System Health

- Database connectivity
- API server status
- Redis cache status
- External service health

### Performance Monitoring

- Response times
- Error rates
- User activity
- System load

### Alert Configuration

- Low balance alerts
- System downtime alerts
- Performance threshold alerts
- Security alerts

## 🚀 Deployment

### Internal Distribution

1. Build release version
2. Distribute via internal channels
3. Configure for production environment
4. Set up monitoring

### App Store Distribution

1. Build release version
2. Submit to app stores
3. Configure for production
4. Set up analytics

## 🤝 Contributing

1. Follow Flutter/Dart style guidelines
2. Write tests for new features
3. Update documentation
4. Submit pull requests

## 📄 License

This project is licensed under the MIT License.

---

**AdBuz Admin App** - Manage your transport system with ease 🚌📊
