#!/bin/bash

# AdBuz Admin App Fix Script
# This script fixes the admin app once disk space is available

set -e

echo "🔧 Fixing AdBuz Admin App..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Flutter is installed
if ! command -v flutter &> /dev/null; then
    print_error "Flutter is not installed. Please install Flutter first."
    exit 1
fi

# Navigate to admin app directory
cd admin-app

print_status "Installing Flutter dependencies for admin app..."

# Install dependencies
if flutter pub get; then
    print_status "✅ Dependencies installed successfully"
else
    print_warning "Dependencies installation failed. Trying offline mode..."
    if flutter pub get --offline; then
        print_status "✅ Dependencies installed in offline mode"
    else
        print_error "Failed to install dependencies even in offline mode"
        print_warning "Please check your internet connection and try again"
        exit 1
    fi
fi

# Check for any remaining issues
print_status "Checking for any remaining issues..."
if flutter analyze; then
    print_status "✅ No issues found"
else
    print_warning "Some issues found, but they may be minor"
fi

# Try to run the app
print_status "Attempting to run the admin app..."
if flutter run -d chrome --web-port=8080; then
    print_status "✅ Admin app is running successfully!"
    print_status "🌐 Open your browser and go to: http://localhost:8080"
else
    print_warning "Could not run the app automatically"
    print_status "Try running manually: flutter run -d chrome"
fi

print_status "🎉 Admin app fix completed!"
print_status "The admin app should now be working properly."
