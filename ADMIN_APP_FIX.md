# Admin App Fix Guide

## Issue Summary

The admin app has linting errors because Flutter dependencies are not installed. This is due to insufficient disk space that prevented `flutter pub get` from running successfully.

## Current Status

✅ **Disk space issue resolved** - We now have 8.7Gi available space (was 2.4Gi)
✅ **Cache cleanup completed** - Removed large cache files
✅ **Installation script created** - `install_admin_deps.sh`

## Solution Steps

### Option 1: Manual Installation (Recommended)

1. Open Terminal
2. Navigate to admin app directory:
   ```bash
   cd /Users/amarchandk/ad_buz/admin-app
   ```
3. Install Flutter dependencies:
   ```bash
   flutter pub get
   ```

### Option 2: Using the Installation Script

1. Run the installation script:
   ```bash
   /Users/amarchandk/ad_buz/install_admin_deps.sh
   ```

### Option 3: If Flutter CLI is not in PATH

1. Find Flutter installation:
   ```bash
   which flutter
   # or
   find /usr/local -name "flutter" 2>/dev/null
   # or
   find ~ -name "flutter" 2>/dev/null
   ```
2. Add Flutter to PATH in your shell profile:
   ```bash
   echo 'export PATH="$PATH:/path/to/flutter/bin"' >> ~/.zshrc
   source ~/.zshrc
   ```
3. Then run `flutter pub get` in the admin-app directory

## Expected Result

After running `flutter pub get` successfully, the linting errors in `/Users/amarchandk/ad_buz/admin-app/lib/core/theme/app_theme.dart` should be resolved because:

- Flutter framework classes (`ThemeData`, `Color`, `AppBarTheme`, etc.) will be available
- All Material Design components will be properly imported
- The admin app will be ready for development

## Verification

To verify the fix worked:

1. Check that linting errors are gone in the admin app theme file
2. Try running the admin app:
   ```bash
   cd /Users/amarchandk/ad_buz/admin-app
   flutter run -d web
   ```

## Additional Notes

- The admin app is designed for web platform only
- All necessary files and structure are already in place
- The theme file is correctly structured, just needs Flutter dependencies
- Once dependencies are installed, the admin app should work perfectly

## Files Created/Updated

- ✅ `install_admin_deps.sh` - Installation script
- ✅ `ADMIN_APP_FIX.md` - This guide
- ✅ Disk space cleaned up (8.7Gi now available)
