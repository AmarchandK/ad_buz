#!/bin/bash

# AdBuz Disk Space Check Script
# This script checks if you have enough disk space to install dependencies

echo "🔍 Checking disk space for AdBuz project..."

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

# Check disk space
echo "📊 Current disk usage:"
df -h

echo ""
echo "💾 Disk space analysis:"

# Get available space in GB
AVAILABLE_SPACE=$(df -h / | awk 'NR==2 {print $4}' | sed 's/Gi//' | sed 's/Mi//')

if [[ $AVAILABLE_SPACE == *"Gi"* ]]; then
    AVAILABLE_GB=$(echo $AVAILABLE_SPACE | sed 's/Gi//')
    if (( $(echo "$AVAILABLE_GB > 3" | bc -l) )); then
        print_status "✅ Sufficient disk space available ($AVAILABLE_SPACE)"
        print_status "You can proceed with installing dependencies"
    else
        print_warning "⚠️ Low disk space ($AVAILABLE_SPACE)"
        print_warning "You may need to free up space before installing dependencies"
    fi
elif [[ $AVAILABLE_SPACE == *"Mi"* ]]; then
    AVAILABLE_MB=$(echo $AVAILABLE_SPACE | sed 's/Mi//')
    if (( $(echo "$AVAILABLE_MB > 3000" | bc -l) )); then
        print_status "✅ Sufficient disk space available ($AVAILABLE_SPACE)"
    else
        print_error "❌ Insufficient disk space ($AVAILABLE_SPACE)"
        print_error "You need at least 3GB free space"
    fi
else
    print_warning "⚠️ Could not determine available space"
fi

echo ""
echo "🧹 Recommended cleanup commands:"
echo "npm cache clean --force"
echo "docker system prune -a --volumes"
echo "flutter clean"
echo "flutter pub cache clean"
echo "xcrun simctl delete unavailable"
echo "rm -rf ~/Library/Developer/Xcode/DerivedData"

echo ""
echo "📱 After freeing up space, run:"
echo "./fix_admin_app.sh"
