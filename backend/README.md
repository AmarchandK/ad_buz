# AdBuz Backend API

The backend API for AdBuz bus tracking system, built with NestJS, TypeORM, and PostgreSQL.

## 🚀 Features

- **RESTful API**: Complete CRUD operations for all entities
- **Real-time Updates**: WebSocket support for live tracking
- **Authentication**: JWT-based secure authentication
- **Payment Processing**: Wallet and external payment integration
- **Admin Panel**: Comprehensive administrative tools
- **Database Management**: PostgreSQL with TypeORM
- **Caching**: Redis for performance optimization
- **Documentation**: Swagger/OpenAPI documentation

## 🛠️ Tech Stack

- **NestJS**: Node.js framework
- **TypeORM**: Database ORM
- **PostgreSQL**: Primary database
- **Redis**: Caching and sessions
- **JWT**: Authentication
- **WebSocket**: Real-time communication
- **Swagger**: API documentation
- **Docker**: Containerization

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 15+
- Redis 7+
- Docker (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ad_buz/backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

4. **Database setup**
   ```bash
   # Start PostgreSQL and Redis
   docker-compose up -d postgres redis
   
   # Run migrations
   npm run migration:run
   ```

5. **Start development server**
   ```bash
   npm run start:dev
   ```

## 📁 Project Structure

```
src/
├── auth/                  # Authentication module
├── users/                # User management
├── buses/                # Bus management
├── routes/               # Route management
├── stops/                # Bus stop management
├── wallet/               # Wallet and transactions
├── notifications/        # Notification system
├── admin/                # Admin functionality
├── common/               # Shared utilities
│   ├── decorators/      # Custom decorators
│   ├── filters/         # Exception filters
│   ├── guards/          # Authentication guards
│   ├── interceptors/    # Response interceptors
│   ├── pipes/           # Validation pipes
│   └── services/        # Shared services
└── database/            # Database configuration
    ├── entities/        # TypeORM entities
    ├── migrations/      # Database migrations
    └── seeds/           # Database seeds
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file with the following variables:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_NAME=adbuz

# Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d

# Firebase Configuration
FIREBASE_PROJECT_ID=your-firebase-project-id
FIREBASE_PRIVATE_KEY=your-firebase-private-key
FIREBASE_CLIENT_EMAIL=your-firebase-client-email

# External Services
GOOGLE_MAPS_API_KEY=your-google-maps-api-key
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=your-twilio-phone-number

# Payment Gateway
PAYMENT_GATEWAY_KEY=your-payment-gateway-key
PAYMENT_GATEWAY_SECRET=your-payment-gateway-secret

# Application Configuration
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

## 📊 API Documentation

Once the server is running, visit:
- **Swagger UI**: http://localhost:3000/api/docs
- **API Base URL**: http://localhost:3000/api

### Key Endpoints

#### Authentication
- `POST /api/auth/send-otp` - Send OTP for phone verification
- `POST /api/auth/verify-otp` - Verify OTP and login
- `POST /api/auth/refresh-token` - Refresh access token
- `GET /api/auth/profile` - Get current user profile

#### Buses
- `GET /api/buses` - Get all active buses
- `GET /api/buses/nearby` - Find nearby buses
- `GET /api/buses/:id` - Get bus by ID
- `PUT /api/buses/:id/location` - Update bus location

#### Routes
- `GET /api/routes` - Get all active routes
- `GET /api/routes/:id` - Get route by ID
- `GET /api/routes/:id/fare` - Calculate route fare
- `GET /api/routes/:id/next-bus` - Get next bus time

#### Wallet
- `GET /api/wallet` - Get wallet information
- `POST /api/wallet/recharge` - Recharge wallet
- `POST /api/wallet/payment` - Make payment
- `GET /api/wallet/transactions` - Get transaction history

#### Admin
- `GET /api/admin/dashboard` - Get dashboard statistics
- `GET /api/admin/analytics/users` - Get user analytics
- `GET /api/admin/analytics/revenue` - Get revenue analytics
- `GET /api/admin/system/health` - Get system health

## 🗄️ Database Schema

### Core Entities

#### Users
- User authentication and profile information
- Wallet relationship
- Notification preferences

#### Buses
- Bus fleet management
- Real-time location tracking
- Driver assignments

#### Routes
- Route configuration
- Schedule management
- Fare calculation

#### Bus Stops
- Stop locations and amenities
- Route associations

#### Transactions
- Payment processing
- Wallet operations
- Transaction history

#### Notifications
- Push notification management
- User communication

## 🔄 Database Migrations

### Create Migration
```bash
npm run migration:generate -- -n MigrationName
```

### Run Migrations
```bash
npm run migration:run
```

### Revert Migration
```bash
npm run migration:revert
```

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### E2E Tests
```bash
npm run test:e2e
```

### Test Coverage
```bash
npm run test:cov
```

### Watch Mode
```bash
npm run test:watch
```

## 🐳 Docker Development

### Using Docker Compose
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f backend

# Stop services
docker-compose down
```

### Manual Docker Build
```bash
# Build image
docker build -t adbuz-backend .

# Run container
docker run -p 3000:3000 adbuz-backend
```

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
- Rate limiting with Throttler
- CORS configuration
- Request validation with class-validator

## 📈 Performance

### Database Optimization
- Indexes on frequently queried columns
- Connection pooling
- Query optimization

### Caching Strategy
- Redis for session storage
- API response caching
- Database query caching

### Monitoring
- Application logs
- Database performance metrics
- API response times

## 🚀 Deployment

### Production Environment
1. Set up production database
2. Configure environment variables
3. Build the application
4. Run database migrations
5. Start the application

### Docker Production
```bash
# Build production image
docker build -f Dockerfile -t adbuz-backend:prod .

# Run production container
docker run -d -p 3000:3000 --env-file .env.prod adbuz-backend:prod
```

### Environment-specific Configuration
- Development: Local database, debug logging
- Staging: Staging database, limited logging
- Production: Production database, error logging only

## 📊 Monitoring & Logging

### Application Logs
- Request/response logging
- Error tracking
- Performance metrics

### Health Checks
- Database connectivity
- Redis connectivity
- External service status

### Metrics
- API response times
- Database query performance
- Memory usage
- CPU usage

## 🔧 Development Tools

### Code Quality
- ESLint for code linting
- Prettier for code formatting
- Husky for git hooks

### Database Tools
- TypeORM CLI for migrations
- pgAdmin for database management
- Database seeds for test data

## 🤝 Contributing

1. Follow NestJS best practices
2. Write tests for new features
3. Update API documentation
4. Follow coding standards
5. Submit pull requests

## 📄 License

This project is licensed under the MIT License.

---

**AdBuz Backend API** - Powering the future of public transportation 🚌⚡
