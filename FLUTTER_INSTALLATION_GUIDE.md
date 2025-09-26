# Flutter Installation Guide for AdBuz Admin App

## Current Issue

The admin app has linting errors because Flutter is not installed or not in the system PATH. The error `Target of URI doesn't exist: 'package:flutter/material.dart'` indicates that Flutter dependencies are not available.

## Solution Options

### Option 1: Install Flutter (Recommended)

#### Method A: Using Homebrew (macOS)

```bash
# Install Flutter via Homebrew
brew install --cask flutter

# Add Flutter to PATH (add to ~/.zshrc or ~/.bash_profile)
echo 'export PATH="$PATH:/opt/homebrew/bin/flutter/bin"' >> ~/.zshrc
source ~/.zshrc

# Verify installation
flutter --version
```

#### Method B: Manual Installation

```bash
# Download Flutter SDK
cd ~/development
curl -O https://storage.googleapis.com/flutter_infra_release/releases/stable/macos/flutter_macos_arm64_3.24.5-stable.tar.xz

# Extract Flutter
tar xf flutter_macos_arm64_3.24.5-stable.tar.xz

# Add to PATH (add to ~/.zshrc or ~/.bash_profile)
echo 'export PATH="$PATH:$HOME/development/flutter/bin"' >> ~/.zshrc
source ~/.zshrc

# Verify installation
flutter --version
```

### Option 2: Use Flutter from Existing Projects

If you have Flutter installed in other projects, you can use that installation:

```bash
# Find existing Flutter installations
find ~ -name "flutter" -type f 2>/dev/null | grep bin/flutter

# Add the found path to your shell profile
echo 'export PATH="$PATH:/path/to/flutter/bin"' >> ~/.zshrc
source ~/.zshrc
```

### Option 3: Use Flutter from Development Tools

If you have Xcode or other development tools, Flutter might be available:

```bash
# Check if Flutter is available in common locations
ls -la /usr/local/bin/flutter
ls -la /opt/homebrew/bin/flutter
ls -la ~/development/flutter/bin/flutter
```

## After Installing Flutter

### 1. Install Admin App Dependencies

```bash
cd /Users/amarchandk/ad_buz/admin-app
flutter pub get
```

### 2. Verify Installation

```bash
# Check if linting errors are resolved
flutter analyze

# Try running the admin app
flutter run -d web
```

### 3. If Still Having Issues

```bash
# Clean and reinstall
flutter clean
flutter pub get

# Check Flutter doctor
flutter doctor
```

## Alternative: Manual Dependency Resolution

If you cannot install Flutter, you can manually create the necessary files to resolve the linting errors:

### 1. Create Flutter Framework Stubs

Create a minimal Flutter framework structure in the admin app to resolve import errors.

### 2. Use IDE Flutter Extension

If using VS Code or Android Studio, install the Flutter extension which might help resolve the dependencies.

## Expected Result

After successful Flutter installation and dependency resolution:

- ✅ All linting errors in `admin-app/lib/core/theme/app_theme.dart` will be resolved
- ✅ Flutter framework classes (`ThemeData`, `Color`, `AppBarTheme`, etc.) will be available
- ✅ Admin app will be ready for development and testing

## Troubleshooting

### If Flutter Command Not Found

```bash
# Check PATH
echo $PATH

# Reload shell profile
source ~/.zshrc

# Try absolute path
/opt/homebrew/bin/flutter --version
```

### If Permission Issues

```bash
# Fix permissions
sudo chown -R $(whoami) /opt/homebrew
```

### If Network Issues

```bash
# Use mirror for China users
export PUB_HOSTED_URL=https://pub.flutter-io.cn
export FLUTTER_STORAGE_BASE_URL=https://storage.flutter-io.cn
```

## Next Steps

1. Install Flutter using one of the methods above
2. Run `flutter pub get` in the admin-app directory
3. Verify that linting errors are resolved
4. Test the admin app with `flutter run -d web`
