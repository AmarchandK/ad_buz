#!/bin/bash

echo "🔧 AdBuz Flutter Dependencies Fix Script"
echo "========================================"

# Check if Flutter is available
if command -v flutter &> /dev/null; then
    echo "✅ Flutter found in PATH"
    flutter --version
    
    echo ""
    echo "📦 Installing admin app dependencies..."
    cd /Users/amarchandk/ad_buz/admin-app
    flutter pub get
    
    if [ $? -eq 0 ]; then
        echo "✅ Admin app dependencies installed successfully!"
        echo "🎉 Linting errors should now be resolved"
    else
        echo "❌ Failed to install dependencies"
        exit 1
    fi
    
else
    echo "❌ Flutter not found in PATH"
    echo ""
    echo "🔍 Searching for Flutter installations..."
    
    # Search for Flutter in common locations
    FLUTTER_PATHS=(
        "/opt/homebrew/bin/flutter"
        "/usr/local/bin/flutter"
        "$HOME/development/flutter/bin/flutter"
        "$HOME/flutter/bin/flutter"
    )
    
    FOUND_FLUTTER=""
    for path in "${FLUTTER_PATHS[@]}"; do
        if [ -f "$path" ]; then
            echo "✅ Found Flutter at: $path"
            FOUND_FLUTTER="$path"
            break
        fi
    done
    
    if [ -n "$FOUND_FLUTTER" ]; then
        echo ""
        echo "🚀 Using Flutter from: $FOUND_FLUTTER"
        cd /Users/amarchandk/ad_buz/admin-app
        "$FOUND_FLUTTER" pub get
        
        if [ $? -eq 0 ]; then
            echo "✅ Admin app dependencies installed successfully!"
            echo "🎉 Linting errors should now be resolved"
        else
            echo "❌ Failed to install dependencies"
            exit 1
        fi
    else
        echo "❌ No Flutter installation found"
        echo ""
        echo "📋 Please install Flutter first:"
        echo "   1. Run: brew install --cask flutter"
        echo "   2. Add Flutter to PATH in ~/.zshrc"
        echo "   3. Run: source ~/.zshrc"
        echo "   4. Run this script again"
        echo ""
        echo "📖 For detailed instructions, see: FLUTTER_INSTALLATION_GUIDE.md"
        exit 1
    fi
fi

echo ""
echo "🎯 Next steps:"
echo "   1. Check that linting errors are resolved in your IDE"
echo "   2. Try running: flutter run -d web (in admin-app directory)"
echo "   3. If issues persist, see FLUTTER_INSTALLATION_GUIDE.md"
