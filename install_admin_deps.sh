#!/bin/bash

echo "Installing Flutter dependencies for admin app..."

# Navigate to admin app directory
cd /Users/amarchandk/ad_buz/admin-app

# Try to run flutter pub get
if command -v flutter &> /dev/null; then
    echo "Flutter CLI found, running flutter pub get..."
    flutter pub get
else
    echo "Flutter CLI not found in PATH. Please ensure Flutter is installed and added to PATH."
    echo "You can install Flutter dependencies manually by:"
    echo "1. Open terminal"
    echo "2. Navigate to admin-app directory: cd /Users/amarchandk/ad_buz/admin-app"
    echo "3. Run: flutter pub get"
fi

echo "Done!"
