# AdBuz Development Guide

Comprehensive guide for developing and contributing to the AdBuz project.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Flutter 3.x+
- Docker & Docker Compose
- Git
- PostgreSQL 15+
- Redis 7+

### Development Environment Setup

1. **Clone and Setup**

   ```bash
   git clone <repository-url>
   cd ad_buz

   # Start infrastructure services
   docker-compose up -d postgres redis
   ```

2. **Backend Setup**

   ```bash
   cd backend
   npm install
   cp env.example .env
   npm run migration:run
   npm run start:dev
   ```

3. **Mobile Apps Setup**

   ```bash
   # Passenger app
   cd app
   flutter pub get
   flutter run

   # Admin app
   cd admin-app
   flutter pub get
   flutter run
   ```

## 🏗️ Architecture Overview

### System Architecture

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

### Data Flow

1. **Mobile Apps** → **Backend API** → **Database**
2. **Real-time Updates** via WebSocket
3. **Push Notifications** via Firebase
4. **Payment Processing** via external gateways

## 📁 Project Structure

```
ad_buz/
├── app/                    # Flutter passenger app
│   ├── lib/
│   │   ├── core/          # Core functionality
│   │   ├── features/      # Feature modules
│   │   └── shared/        # Shared components
│   └── pubspec.yaml
├── admin-app/             # Flutter admin app
│   ├── lib/
│   │   ├── core/          # Core functionality
│   │   ├── features/      # Feature modules
│   │   └── shared/        # Shared components
│   └── pubspec.yaml
├── backend/               # NestJS backend
│   ├── src/
│   │   ├── auth/          # Authentication
│   │   ├── users/         # User management
│   │   ├── buses/         # Bus management
│   │   ├── routes/        # Route management
│   │   ├── stops/         # Bus stop management
│   │   ├── wallet/        # Wallet & transactions
│   │   ├── notifications/ # Notification system
│   │   ├── admin/         # Admin functionality
│   │   ├── common/        # Shared utilities
│   │   └── database/      # Database entities
│   └── package.json
├── admin/                 # Web admin panel (React)
├── shared/                # Shared types
└── docker-compose.yml     # Development environment
```

## 🔧 Development Workflow

### 1. Feature Development

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes
# - Backend: Add/modify API endpoints
# - Frontend: Update UI/UX
# - Mobile: Implement features

# Test changes
npm run test          # Backend tests
flutter test          # Mobile tests

# Commit changes
git add .
git commit -m "feat: add new feature"

# Push and create PR
git push origin feature/new-feature
```

### 2. Code Review Process

1. Create Pull Request
2. Request review from team members
3. Address feedback
4. Merge after approval

### 3. Testing Strategy

- **Unit Tests**: Individual component testing
- **Integration Tests**: API endpoint testing
- **E2E Tests**: Complete user flow testing
- **Mobile Tests**: Widget and integration tests

## 🛠️ Backend Development

### API Development

```typescript
// Example: Creating a new endpoint
@Controller("buses")
export class BusesController {
  @Get()
  @ApiOperation({ summary: "Get all buses" })
  async findAll(): Promise<Bus[]> {
    return this.busesService.findAll();
  }
}
```

### Database Operations

```typescript
// Example: Entity definition
@Entity("buses")
export class Bus {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  busNumber: string;

  @Column({ type: "decimal", precision: 10, scale: 8 })
  currentLatitude: number;
}
```

### Authentication

```typescript
// Example: Protected endpoint
@UseGuards(JwtAuthGuard)
@Get('profile')
async getProfile(@Request() req) {
  return req.user;
}
```

## 📱 Mobile Development

### Flutter App Structure

```dart
// Example: BLoC pattern
class AuthBloc extends Bloc<AuthEvent, AuthState> {
  AuthBloc() : super(AuthInitial()) {
    on<AuthLoginRequested>(_onAuthLoginRequested);
  }
}
```

### State Management

- **BLoC Pattern**: For complex state management
- **Provider**: For simple state sharing
- **SharedPreferences**: For local storage

### API Integration

```dart
// Example: API service
class ApiService {
  final Dio _dio = Dio();

  Future<User> login(String phone, String otp) async {
    final response = await _dio.post('/auth/verify-otp', data: {
      'phoneNumber': phone,
      'otp': otp,
    });
    return User.fromJson(response.data);
  }
}
```

## 🗄️ Database Development

### Entity Design

```typescript
// Example: User entity
@Entity("users")
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ unique: true })
  phoneNumber: string;

  @OneToOne(() => Wallet, (wallet) => wallet.user)
  wallet: Wallet;
}
```

### Migrations

```bash
# Generate migration
npm run migration:generate -- -n AddUserPreferences

# Run migrations
npm run migration:run

# Revert migration
npm run migration:revert
```

### Seeding

```typescript
// Example: Database seeding
export class UserSeeder {
  async run(): Promise<void> {
    const users = await this.createUsers();
    await this.userRepository.save(users);
  }
}
```

## 🔒 Security Best Practices

### Authentication

- JWT tokens with expiration
- Phone number verification
- Role-based access control

### Data Protection

- Input validation
- SQL injection prevention
- XSS protection
- HTTPS enforcement

### API Security

- Rate limiting
- CORS configuration
- Request validation

## 📊 Performance Optimization

### Backend Optimization

- Database indexing
- Query optimization
- Caching strategies
- Connection pooling

### Mobile Optimization

- Image caching
- State management efficiency
- Memory management
- Network optimization

## 🧪 Testing Guidelines

### Backend Testing

```typescript
// Example: Unit test
describe("BusesService", () => {
  it("should return all active buses", async () => {
    const result = await busesService.findAll();
    expect(result).toBeDefined();
    expect(Array.isArray(result)).toBe(true);
  });
});
```

### Mobile Testing

```dart
// Example: Widget test
testWidgets('Login page displays correctly', (WidgetTester tester) async {
  await tester.pumpWidget(AdBuzApp());
  expect(find.text('Welcome Back'), findsOneWidget);
});
```

## 🐳 Docker Development

### Development Environment

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f backend

# Stop services
docker-compose down
```

### Database Management

```bash
# Access PostgreSQL
docker-compose exec postgres psql -U postgres -d adbuz

# Access Redis
docker-compose exec redis redis-cli
```

## 📈 Monitoring & Debugging

### Backend Monitoring

- Application logs
- Database performance
- API response times
- Error tracking

### Mobile Debugging

- Flutter Inspector
- Network debugging
- Performance profiling
- Crash reporting

## 🚀 Deployment

### Staging Environment

1. Deploy to staging server
2. Run integration tests
3. Performance testing
4. User acceptance testing

### Production Deployment

1. Build production images
2. Deploy to production
3. Monitor system health
4. Rollback if needed

## 🤝 Contributing Guidelines

### Code Standards

- Follow TypeScript/JavaScript best practices
- Use ESLint and Prettier
- Write meaningful commit messages
- Add tests for new features

### Pull Request Process

1. Create feature branch
2. Make changes with tests
3. Update documentation
4. Create pull request
5. Address review feedback
6. Merge after approval

### Commit Convention

```
feat: add new feature
fix: bug fix
docs: documentation update
style: code formatting
refactor: code refactoring
test: add tests
chore: maintenance tasks
```

## 📚 Resources

### Documentation

- [NestJS Documentation](https://docs.nestjs.com/)
- [Flutter Documentation](https://flutter.dev/docs)
- [TypeORM Documentation](https://typeorm.io/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

### Tools

- [Postman](https://www.postman.com/) - API testing
- [pgAdmin](https://www.pgadmin.org/) - Database management
- [Redis Commander](https://github.com/joeferner/redis-commander) - Redis management
- [Flutter Inspector](https://flutter.dev/docs/development/tools/flutter-inspector) - Flutter debugging

## 🆘 Troubleshooting

### Common Issues

1. **Database Connection**: Check PostgreSQL is running
2. **API Errors**: Verify backend is accessible
3. **Mobile Build Issues**: Check Flutter version
4. **Docker Issues**: Restart containers

### Getting Help

- Check existing issues
- Create new issue with details
- Ask in team chat
- Review documentation

---

**AdBuz Development Guide** - Building the future of transportation 🚌💻
