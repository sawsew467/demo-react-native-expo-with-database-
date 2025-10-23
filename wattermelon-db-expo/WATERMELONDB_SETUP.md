# WatermelonDB with Expo - Setup and Running Guide

## Overview
This project has been configured to use WatermelonDB with Expo Development Build (no full eject required).

## Database Structure

```
database/
├── models/
│   ├── Post.ts          # Post model
│   ├── Comment.ts       # Comment model
│   └── index.ts         # Model exports
├── schemas/
│   └── index.ts         # Schema definition
├── DatabaseProvider.tsx # React Context Provider
└── index.ts            # Database configuration
```

## Installation

All dependencies are pre-installed:
- `@nozbe/watermelondb`
- `@nozbe/with-observables`
- `expo-build-properties`
- `@babel/plugin-proposal-decorators`

## Running the Application

### Important Note:
**WatermelonDB DOES NOT work with Expo Go!** You need to build a development client.

### Method 1: Run on iOS Simulator (Mac only)

```bash
# Build and run on iOS simulator
npx expo run:ios
```

This command will:
1. Build native iOS app with WatermelonDB linked
2. Start Metro bundler
3. Automatically open iOS Simulator and install app
4. Run the app

### Method 2: Run on Android Emulator

```bash
# Build and run on Android emulator
npx expo run:android
```

Make sure you have:
1. Installed Android Studio
2. Android Emulator running
3. Or connected Android phone with USB debugging enabled

### Method 3: Build Development Client for Physical Device

#### iOS (requires Apple Developer account)
```bash
npx expo install expo-dev-client
npx eas build --profile development --platform ios
```

#### Android
```bash
npx expo install expo-dev-client
npx eas build --profile development --platform android
```

After the build completes, download and install the file on your device, then:
```bash
npx expo start --dev-client
```

## Demo Features

The demo application includes:

1. **Create New Posts**
   - Form to enter title and content
   - Data is saved to local SQLite

2. **Display Posts List**
   - Automatic real-time updates
   - Sorted by newest first
   - Shows post count

3. **Delete Posts**
   - Confirmation dialog
   - UI automatically updates after deletion

4. **Reactive Updates**
   - Uses `useEffect` with `observe()`
   - UI automatically updates when data changes

## Code Structure

### Database Schema (database/schemas/index.ts)
```typescript
- posts table: id, title, body, created_at, updated_at
- comments table: id, body, post_id, created_at, updated_at
```

### Models
- **Post**: Post with title, body and relation to comments
- **Comment**: Comment belongs to a post

### Database Configuration
- SQLite adapter with JSI enabled (iOS/Android)
- Hermes JavaScript engine
- React Native New Architecture enabled

## Troubleshooting

### Error "Cannot read property 'initializeJSI' of null"
→ You are running with Expo Go. Must build development client!

### CocoaPods Error (iOS)
```bash
cd ios
pod install
cd ..
npx expo run:ios
```

### Gradle Error (Android)
```bash
cd android
./gradlew clean
cd ..
npx expo run:android
```

### Clear cache and rebuild
```bash
# Clear Metro cache
npx expo start --clear

# Rebuild from scratch
npx expo prebuild --clean
npx expo run:ios # or run:android
```

## Important Configuration Files

1. **app.json**: Expo configuration with build properties and custom plugin
2. **babel.config.js**: Decorators and Reanimated support
3. **plugins/watermelondb-plugin.js**: Custom config plugin for native setup
4. **database/index.ts**: Database initialization with JSI

## Development Workflow

1. After changing schema:
```bash
# Delete old database and rebuild
npx expo prebuild --clean
npx expo run:ios # or android
```

2. After changing JS code:
```bash
# Just reload app (press 'r' in Metro terminal)
```

3. After changing native code or plugins:
```bash
npx expo prebuild
npx expo run:ios # or android
```

## Reference Documentation

- [WatermelonDB Docs](https://watermelondb.dev/)
- [Expo Development Builds](https://docs.expo.dev/develop/development-builds/introduction/)
- [Expo Config Plugins](https://docs.expo.dev/guides/config-plugins/)
