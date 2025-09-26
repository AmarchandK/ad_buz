# AdBuz Installation Guide

This guide provides step-by-step instructions for installing and setting up the AdBuz project, including solutions for disk space issues.

## 🚨 Disk Space Solutions

If you're facing disk space issues (100% capacity), here are several solutions:

### Option 1: Clean Up System (Recommended)

```bash
# Clean npm cache
npm cache clean --force

# Clean Docker
docker system prune -a --volumes

# Clean Flutter cache
flutter clean
flutter pub cache clean

# Remove old iOS simulators
xcrun simctl delete unavailable

# Clean Xcode derived data
rm -rf ~/Library/Developer/Xcode/DerivedData

# Clean system logs
sudo rm -rf /var/log/*.log
```

### Option 2: Use Minimal Dependencies

```bash
# Use the minimal package.json for backend
cd backend
cp package-minimal.json package.json
npm install --production
```

### Option 3: Install Dependencies Selectively

```bash
# Install only essential dependencies first
cd backend
npm install @nestjs/common @nestjs/core @nestjs/platform-express typescript ts-node
```

## 📦 Installation Steps

### Prerequisites

- Node.js 18+
- Flutter 3.x+
- Docker & Docker Compose
- At least 3GB free disk space

### 1. Clone and Setup

```bash
git clone <repository-url>
cd ad_buz
```

### 2. Backend Setup

```bash
cd backend

# Option A: Full installation (if you have space)
npm install

# Option B: Minimal installation (if space is limited)
cp package-minimal.json package.json
npm install --production

# Copy environment file
cp env.example .env
# Edit .env with your configuration

# Start database services
docker-compose up -d postgres redis

# Run migrations (when backend is ready)
npm run migration:run

# Start development server
npm run start:dev
```

### 3. Flutter Apps Setup

```bash
# Passenger App
cd app
flutter pub get
flutter run

# Admin App (Web)
cd admin-app
flutter pub get
flutter run -d chrome
```

### 4. Development Environment

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f
```

## 🚀 Production Deployment

### Quick Deployment

```bash
# Make deployment script executable
chmod +x deploy.sh

# Run deployment
./deploy.sh
```

### Manual Deployment

```bash
# 1. Set up environment
cp env.production .env
# Edit .env with production values

# 2. Generate SSL certificates
mkdir -p nginx/ssl
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout nginx/ssl/key.pem \
  -out nginx/ssl/cert.pem \
  -subj "/C=US/ST=State/L=City/O=Organization/CN=yourdomain.com"

# 3. Deploy with Docker Compose
docker-compose -f docker-compose.prod.yml up -d --build

# 4. Run migrations
docker-compose -f docker-compose.prod.yml exec backend npm run migration:run
```

## 🔧 Troubleshooting

### Disk Space Issues

1. **Clean npm cache**: `npm cache clean --force`
2. **Remove node_modules**: `rm -rf node_modules && npm install`
3. **Use minimal dependencies**: Use `package-minimal.json`
4. **Clean Docker**: `docker system prune -a --volumes`

### Flutter Issues

1. **Clean Flutter**: `flutter clean && flutter pub get`
2. **Update Flutter**: `flutter upgrade`
3. **Check Flutter doctor**: `flutter doctor`

### Backend Issues

1. **Check environment**: Verify `.env` file
2. **Database connection**: Ensure PostgreSQL is running
3. **Port conflicts**: Check if port 3000 is available

### Docker Issues

1. **Restart Docker**: Restart Docker Desktop
2. **Clean containers**: `docker-compose down && docker-compose up -d`
3. **Check logs**: `docker-compose logs -f`

## 📊 System Requirements

### Minimum Requirements

- **RAM**: 4GB
- **Disk Space**: 5GB free
- **CPU**: 2 cores
- **OS**: macOS 10.15+, Ubuntu 18.04+, Windows 10

### Recommended Requirements

- **RAM**: 8GB
- **Disk Space**: 10GB free
- **CPU**: 4 cores
- **OS**: Latest versions

## 🔒 Security Checklist

Before deploying to production:

- [ ] Change all default passwords
- [ ] Generate secure JWT secrets
- [ ] Configure proper SSL certificates
- [ ] Set up firewall rules
- [ ] Enable database encryption
- [ ] Configure backup strategies
- [ ] Set up monitoring and logging
- [ ] Review and update CORS settings

## 📞 Support

If you encounter issues:

1. Check the logs: `docker-compose logs -f`
2. Verify environment variables
3. Check system requirements
4. Review the troubleshooting section
5. Create an issue in the repository

## 🎯 Next Steps

After successful installation:

1. **Configure Firebase** for authentication and notifications
2. **Set up Google Maps API** for location services
3. **Configure Twilio** for SMS services
4. **Set up payment gateway** for transactions
5. **Configure monitoring** and logging
6. **Set up CI/CD** pipeline
7. **Configure backup** strategies

---

**AdBuz Installation Guide** - Get your bus tracking system up and running! 🚌⚡
