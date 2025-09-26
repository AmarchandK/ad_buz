# AdBuz Quick Start Guide

Get AdBuz up and running in minutes with this quick start guide.

## 🚀 Quick Start (5 Minutes)

### Prerequisites Check

```bash
# Check if you have the required tools
node --version    # Should be 18+
flutter --version # Should be 3.x+
docker --version  # Should be installed
```

### 1. Start Infrastructure (1 minute)

```bash
cd ad_buz
docker-compose up -d postgres redis
```

### 2. Backend Setup (2 minutes)

```bash
cd backend

# If you have disk space issues, use minimal setup
cp package-minimal.json package.json

# Install dependencies
npm install

# Copy and configure environment
cp env.example .env
# Edit .env with your settings (minimal changes needed)

# Start backend
npm run start:dev
```

### 3. Flutter Apps (2 minutes)

```bash
# Terminal 1 - Passenger App
cd app
flutter pub get
flutter run

# Terminal 2 - Admin App
cd admin-app
flutter pub get
flutter run -d chrome
```

## 🎯 What You'll See

- **Backend API**: http://localhost:3000/api
- **API Documentation**: http://localhost:3000/api/docs
- **Passenger App**: Running on your device/emulator
- **Admin App**: Running in your browser

## 🔧 Quick Configuration

### Essential Environment Variables

```env
# In backend/.env
DB_PASSWORD=password123
JWT_SECRET=your-secret-key-here
GOOGLE_MAPS_API_KEY=your-google-maps-key
```

### Firebase Setup (Optional)

1. Create Firebase project
2. Enable Authentication (Phone)
3. Enable Cloud Messaging
4. Download config files to app/android/app/ and app/ios/Runner/

## 🚨 Common Issues & Solutions

### "No space left on device"

```bash
# Clean up space
npm cache clean --force
docker system prune -a
flutter clean
```

### "Port already in use"

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### "Flutter pub get failed"

```bash
# Clean and retry
flutter clean
flutter pub cache clean
flutter pub get
```

## 📱 Testing the Apps

### Passenger App

1. Open the app
2. Enter phone number
3. Enter any 6-digit OTP (demo mode)
4. Explore the map and features

### Admin App

1. Open in browser
2. Login with any credentials (demo mode)
3. View dashboard and analytics
4. Manage buses and routes

## 🚀 Production Deployment

### One-Command Deployment

```bash
./deploy.sh
```

### Manual Deployment

```bash
# Set production environment
cp env.production .env
# Edit .env with production values

# Deploy
docker-compose -f docker-compose.prod.yml up -d --build
```

## 📊 Health Checks

### Backend Health

```bash
curl http://localhost:3000/api/health
```

### Database Health

```bash
docker-compose exec postgres pg_isready
```

### Redis Health

```bash
docker-compose exec redis redis-cli ping
```

## 🎉 Success!

If everything is running, you should see:

- ✅ Backend API responding
- ✅ Database connected
- ✅ Flutter apps running
- ✅ Admin panel accessible

## 🔄 Development Workflow

### Making Changes

1. **Backend**: Edit files in `backend/src/`
2. **Flutter**: Edit files in `app/lib/` or `admin-app/lib/`
3. **Database**: Add migrations in `backend/src/database/migrations/`

### Hot Reload

- **Backend**: Automatically restarts on changes
- **Flutter**: Press `r` in terminal for hot reload

## 📚 Next Steps

1. **Read the full documentation**: [README.md](README.md)
2. **Configure external services**: Firebase, Google Maps, Twilio
3. **Customize the UI**: Modify themes and components
4. **Add features**: Extend the functionality
5. **Deploy to production**: Use the deployment guide

## 🆘 Need Help?

- **Documentation**: Check [README.md](README.md) and [DEVELOPMENT.md](DEVELOPMENT.md)
- **Installation Issues**: See [INSTALLATION_GUIDE.md](INSTALLATION_GUIDE.md)
- **Disk Space**: Follow the cleanup steps above
- **Still Stuck**: Create an issue in the repository

---

**AdBuz Quick Start** - From zero to running in 5 minutes! 🚌⚡
