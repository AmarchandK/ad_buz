# AdBuz Shared Types

Shared TypeScript types and interfaces used across all AdBuz projects.

## 📁 Structure

```
shared/
├── types/                 # TypeScript type definitions
│   ├── user.types.ts     # User and authentication types
│   ├── bus.types.ts      # Bus, route, and stop types
│   ├── transaction.types.ts # Wallet and transaction types
│   ├── notification.types.ts # Notification types
│   ├── admin.types.ts    # Admin and analytics types
│   └── index.ts          # Main export file
└── README.md            # This file
```

## 🎯 Purpose

This shared package provides:

- **Type Safety**: Consistent types across frontend and backend
- **API Contracts**: Defined interfaces for API communication
- **Code Reuse**: Shared types reduce duplication
- **Documentation**: Self-documenting code with TypeScript

## 📦 Usage

### In Flutter Apps

```dart
// Import shared types (when available as Dart package)
import 'package:adbuz_shared/types.dart';
```

### In Backend (NestJS)

```typescript
import { User, Bus, Transaction } from "../shared/types";
```

### In Web Admin Panel

```typescript
import { DashboardStats, UserAnalytics } from "../shared/types";
```

## 🔧 Type Categories

### User Types (`user.types.ts`)

- User entity and profile
- Authentication responses
- Wallet information
- User preferences

### Bus Types (`bus.types.ts`)

- Bus fleet management
- Route configuration
- Bus stop information
- Location and tracking

### Transaction Types (`transaction.types.ts`)

- Payment processing
- Wallet operations
- Transaction history
- Refund management

### Notification Types (`notification.types.ts`)

- Push notifications
- Alert management
- User communication
- Notification preferences

### Admin Types (`admin.types.ts`)

- Dashboard analytics
- System monitoring
- User management
- Revenue tracking

## 📋 API Response Types

### Standard Response Format

```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
}
```

### Paginated Response

```typescript
interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
```

### Error Response

```typescript
interface ErrorResponse {
  success: false;
  error: string;
  message: string;
  statusCode: number;
  timestamp: string;
  path: string;
  method: string;
}
```

## 🔄 Type Evolution

### Versioning

- Types are versioned with the main project
- Breaking changes require major version updates
- Backward compatibility maintained when possible

### Migration Strategy

1. Add new optional fields
2. Deprecate old fields with comments
3. Remove deprecated fields in next major version

## 🧪 Type Testing

### Type Validation

```typescript
// Example type validation
function validateUser(user: User): boolean {
  return !!(user.id && user.phoneNumber && user.isActive !== undefined);
}
```

### Runtime Type Checking

```typescript
// Example runtime type checking
function isUser(obj: any): obj is User {
  return (
    obj &&
    typeof obj.id === "string" &&
    typeof obj.phoneNumber === "string" &&
    typeof obj.isActive === "boolean"
  );
}
```

## 📚 Documentation

### Type Documentation

Each type includes:

- JSDoc comments
- Usage examples
- Related types
- Validation rules

### API Documentation

Types are used to generate:

- Swagger/OpenAPI documentation
- Client SDK documentation
- Integration guides

## 🔧 Development

### Adding New Types

1. Create new type file if needed
2. Add types to appropriate category
3. Export from `index.ts`
4. Update documentation
5. Add tests if applicable

### Modifying Existing Types

1. Consider backward compatibility
2. Update all related types
3. Update documentation
4. Test changes across projects

## 📦 Distribution

### NPM Package (Future)

```bash
# Publish as NPM package
npm publish @adbuz/shared-types
```

### Git Submodule (Current)

```bash
# Add as git submodule
git submodule add <repository-url> shared
```

## 🤝 Contributing

1. Follow TypeScript best practices
2. Add JSDoc comments
3. Include usage examples
4. Update documentation
5. Test type changes

## 📄 License

This project is licensed under the MIT License.

---

**AdBuz Shared Types** - Consistent types across all platforms 🔄📝
