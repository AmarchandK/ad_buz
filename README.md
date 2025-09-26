# AdBuz - Bus Tracking & Management System

A comprehensive bus tracking and ticketing platform built with Flutter, NestJS, and PostgreSQL. AdBuz provides real-time bus tracking, digital wallet payments, and administrative tools for transport management.

## 🚀 Features

### Mobile App (Flutter)

- **Real-time Bus Tracking**: Live location updates and arrival predictions
- **Digital Wallet**: Seamless payments and recharge options
- **Route Planning**: Find buses and plan journeys
- **Notifications**: Bus arrival alerts and service updates
- **User Profile**: Manage personal information and preferences

### Admin App (Flutter)

- **Dashboard**: Comprehensive analytics and system overview
- **Bus Management**: Track and manage fleet operations
- **Route Management**: Create and modify bus routes
- **User Management**: Monitor and manage user accounts
- **Analytics**: Revenue and usage insights

### Backend API (NestJS)

- **RESTful API**: Complete CRUD operations for all entities
- **Real-time Updates**: WebSocket support for live tracking
- **Authentication**: JWT-based secure authentication
- **Payment Processing**: Wallet and external payment integration
- **Admin Panel**: Comprehensive administrative tools

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Flutter App   │    │  Flutter Admin  │    │   Web Admin     │
│   (Passengers)  │    │      App        │    │     Panel       │
└─────────┬───────┘    └─────────┬───────┘    └─────────┬───────┘
          │                      │                      │
          └──────────────────────┼──────────────────────┘
                                 │
                    ┌─────────────┴─────────────┐
                    │      NestJS Backend       │
                    │         (API)             │
                    └─────────────┬─────────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    │      PostgreSQL           │
                    │      (Database)           │
                    └───────────────────────────┘
```

## 📁 Project Structure

```
ad_buz/
├── app/                    # Flutter mobile app (passengers)
├── admin-app/             # Flutter admin app (transport managers)
├── backend/               # NestJS backend API
├── admin/                 # Web admin panel (React)
├── shared/                # Shared types and interfaces
├── docker-compose.yml     # Docker development setup
└── README.md             # This file
```

## 🛠️ Technology Stack

### Frontend

- **Flutter 3.x+**: Cross-platform mobile development
- **BLoC Pattern**: State management
- **Google Maps**: Location services
- **Firebase**: Authentication and notifications

### Backend

- **NestJS**: Node.js framework
- **TypeORM**: Database ORM
- **PostgreSQL**: Primary database
- **Redis**: Caching and sessions
- **JWT**: Authentication
- **WebSocket**: Real-time communication

### DevOps

- **Docker**: Containerization
- **Docker Compose**: Development environment
- **Git**: Version control

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Flutter 3.x+
- Docker & Docker Compose
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ad_buz
```

### 2. Start Development Environment

```bash
# Start all services with Docker Compose
docker-compose up -d

# This will start:
# - PostgreSQL database (port 5432)
# - Redis cache (port 6379)
# - Backend API (port 3000)
# - Web Admin Panel (port 3001)
# - pgAdmin (port 5050)
```

### 3. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Copy environment file
cp env.example .env

# Run database migrations
npm run migration:run

# Start development server
npm run start:dev
```

### 4. Setup Flutter Apps

```bash
# For passenger app
cd app
flutter pub get
flutter run

# For admin app
cd admin-app
flutter pub get
flutter run
```

### 5. Setup Web Admin Panel

```bash
cd admin
npm install
npm start
```

## 📱 Mobile App Setup

### Flutter App (Passengers)

1. Navigate to `app/` directory
2. Run `flutter pub get` to install dependencies
3. Configure Firebase project
4. Update API endpoints in `lib/core/constants/app_constants.dart`
5. Run `flutter run` to start the app

### Flutter Admin App

1. Navigate to `admin-app/` directory
2. Run `flutter pub get` to install dependencies
3. Configure Firebase project
4. Update API endpoints in `lib/core/constants/app_constants.dart`
5. Run `flutter run` to start the app

## 🔧 Backend API Setup

### Environment Configuration

Create a `.env` file in the `backend/` directory:

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_NAME=adbuz

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d

# Firebase
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY=your-private-key
FIREBASE_CLIENT_EMAIL=your-client-email

# External Services
GOOGLE_MAPS_API_KEY=your-google-maps-key
TWILIO_ACCOUNT_SID=your-twilio-sid
TWILIO_AUTH_TOKEN=your-twilio-token
```

### Database Setup

```bash
# Run migrations
npm run migration:run

# Seed initial data (optional)
npm run seed
```

## 📊 API Documentation

Once the backend is running, visit:

- **Swagger UI**: http://localhost:3000/api/docs
- **API Base URL**: http://localhost:3000/api

### Key Endpoints

- `POST /api/auth/send-otp` - Send OTP for authentication
- `POST /api/auth/verify-otp` - Verify OTP and login
- `GET /api/buses/nearby` - Find nearby buses
- `GET /api/routes` - Get all routes
- `POST /api/wallet/recharge` - Recharge wallet
- `GET /api/admin/dashboard` - Admin dashboard stats

## 🐳 Docker Development

### Start All Services

```bash
docker-compose up -d
```

### View Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
```

### Stop Services

```bash
docker-compose down
```

### Reset Database

```bash
docker-compose down -v
docker-compose up -d
```

## 🧪 Testing

### Backend Tests

```bash
cd backend

# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

### Flutter Tests

```bash
cd app
flutter test

cd admin-app
flutter test
```

## 📈 Performance & Monitoring

### Database Optimization

- Indexes on frequently queried columns
- Connection pooling
- Query optimization

### Caching Strategy

- Redis for session storage
- API response caching
- Static asset caching

### Monitoring

- Application logs
- Database performance metrics
- API response times

## 🔒 Security

### Authentication

- JWT tokens with expiration
- Phone number verification via OTP
- Role-based access control

### Data Protection

- Input validation and sanitization
- SQL injection prevention
- XSS protection
- HTTPS enforcement

### API Security

- Rate limiting
- CORS configuration
- Request validation

## 🚀 Deployment

### Production Environment

1. Set up production database
2. Configure environment variables
3. Build and deploy backend
4. Build and deploy Flutter apps
5. Set up monitoring and logging

### Docker Production

```bash
# Build production images
docker-compose -f docker-compose.prod.yml build

# Deploy to production
docker-compose -f docker-compose.prod.yml up -d
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:

- Create an issue in the repository
- Check the documentation
- Review the API documentation at `/api/docs`

## 🗺️ Roadmap

### Phase 1 (Current)

- ✅ Core bus tracking functionality
- ✅ User authentication and wallet
- ✅ Basic admin panel

### Phase 2 (Next)

- 🔄 Advanced analytics
- 🔄 Multi-language support
- 🔄 Offline capabilities

### Phase 3 (Future)

- 📋 AI-powered predictions
- 📋 Integration with external transport systems
- 📋 Advanced reporting features

---

**AdBuz** - Revolutionizing public transportation through technology 🚌✨
