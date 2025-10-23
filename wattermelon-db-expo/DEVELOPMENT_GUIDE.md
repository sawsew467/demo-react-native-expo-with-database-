# Development Guide - Daily Workflow

## 🚀 First Time - Setup Native App

### Step 1: Install dependencies (if not already done)
```bash
npm install
```

### Step 2: Build native app (IMPORTANT!)

**iOS (on Mac with Xcode):**
```bash
npx expo run:ios
```

**Android (requires Android Studio + Emulator running):**
```bash
npx expo run:android
```

**Note**: This command takes 2-5 minutes the first time. You only need to run it ONCE!

---

## 💻 Daily Development

After building the native app once, each day you only need:

### Method 1: Use Metro Bundler (RECOMMENDED)
```bash
# Start development server
npx expo start --dev-client

# Then:
# - Press 'i' to open iOS simulator
# - Press 'a' to open Android emulator
# - Or open app directly from simulator/emulator
```

### Method 2: Open app from Simulator/Emulator
1. Open iOS Simulator or Android Emulator
2. Find the "wattermelon-db-expo" app (with Expo icon)
3. Run Metro bundler: `npx expo start --dev-client`
4. Open app → Automatically connects to Metro

---

## 🔄 Hot Reload & Fast Refresh

### Automatic reload (Fast Refresh)
- Enabled by default
- Every time you save a file → App automatically updates
- Preserves app state

### Manual reload
In Metro bundler terminal:
- Press `r` → Reload JavaScript
- Press `d` → Open Developer Menu
- Press `j` → Open Chrome Debugger

Or in the app:
- **iOS**: Cmd + D → Developer Menu
- **Android**: Cmd + M → Developer Menu

---

## 🛠️ When to Do What?

### ✅ Only need RELOAD (r) - Most Common

When changing:
- ✏️ React component code
- 📝 TypeScript/JavaScript logic
- 🎨 Styles
- 🗄️ Database queries (without schema changes)
- ➕ Add/delete/edit records in DB

**What to do**: Press `r` in Metro terminal or let Fast Refresh do it automatically

### ⚙️ Need REBUILD - Rare

When changing:
- 🗂️ Database schema (add/remove columns/tables)
- 📦 Install new native modules
- ⚡ Edit app.json or babel.config.js
- 🔧 Edit code in ios/ or android/ folders

**What to do**:
```bash
# Clear and rebuild
npx expo prebuild --clean
npx expo run:ios  # or run:android
```

---

## 📋 Real-World Workflows

### Scenario 1: Edit UI
```bash
# 1. Open Metro (if not already running)
npx expo start --dev-client

# 2. Edit file app/(tabs)/index.tsx
# 3. Save → Fast Refresh automatically reloads
# 4. See results immediately
```

### Scenario 2: Add New Feature (no schema change)
```bash
# 1. Metro is running
# 2. Create new component or edit logic
# 3. Save → Auto reload
# 4. Test immediately
```

### Scenario 3: Change Database Schema
```typescript
// 1. Edit database/schemas/index.ts
// Example: Add new column
tableSchema({
  name: 'posts',
  columns: [
    { name: 'title', type: 'string' },
    { name: 'body', type: 'string' },
    { name: 'author', type: 'string' },  // NEW
    { name: 'created_at', type: 'number' },
  ],
})

// 2. Increase schema version
export const schema = appSchema({
  version: 2,  // Increase from 1 to 2
  tables: [...]
})

// 3. Rebuild app
```
```bash
npx expo run:ios  # or run:android
```

### Scenario 4: Debug Errors
```bash
# 1. Metro is running
# 2. In app: Cmd+D (iOS) or Cmd+M (Android)
# 3. Select "Debug Remote JS"
# 4. Open Chrome DevTools
# 5. View console.log, breakpoints, etc.
```

---

## 🐛 Troubleshooting

### App not connecting to Metro
```bash
# 1. Restart Metro
# Press Ctrl+C to stop
npx expo start --dev-client --clear

# 2. Reload app (press r)
```

### Error "Native module not found"
```bash
# Rebuild native app
npx expo run:ios  # or run:android
```

### App shows white screen
```bash
# 1. Check logs in Metro terminal
# 2. Or view native logs:

# iOS:
npx react-native log-ios

# Android:
npx react-native log-android
```

### Metro is frozen
```bash
# Clear cache and restart
rm -rf node_modules/.cache
npx expo start --dev-client --clear
```

### Rebuild from scratch (clean slate)
```bash
# 1. Clear everything
rm -rf node_modules
rm -rf ios/build
rm -rf android/build
rm -rf .expo

# 2. Reinstall
npm install

# 3. Rebuild
npx expo prebuild --clean
npx expo run:ios  # or run:android
```

---

## 📊 Performance Tips

### 1. Keep Metro running
- Leave Metro running continuously while developing
- Reloads are much faster than restarting

### 2. Use Fast Refresh
- Preserves app state
- No need to reload entire app

### 3. Clear cache when needed
```bash
npx expo start --clear
```

### 4. Check bundle size
```bash
npx expo export --dump-assetmap
```

---

## 🎯 Quick Commands Reference

```bash
# Start development
npx expo start --dev-client

# Build iOS
npx expo run:ios

# Build Android
npx expo run:android

# Clear cache
npx expo start --clear

# Rebuild everything
npx expo prebuild --clean

# Check diagnostics
npx expo-doctor

# View logs
npx react-native log-ios      # iOS
npx react-native log-android   # Android
```

---

## 🔥 Hot Tips

1. **Keep Metro running**: Leave the Metro terminal open continuously, only reload app when needed
2. **Use TypeScript**: Catches errors early, better IntelliSense
3. **Test on real device**: Build development client and install on actual phone
4. **Version control**: Commit frequently, especially before rebuilding
5. **Read logs**: Metro terminal shows all errors clearly

---

## 📱 Test on Real Device (Optional)

### iOS (requires Apple Developer account)
```bash
# 1. Connect iPhone via USB
# 2. Open Xcode
# 3. Select your device
# 4. Run:
npx expo run:ios --device
```

### Android
```bash
# 1. Enable USB debugging on phone
# 2. Connect via USB
# 3. Check device:
adb devices

# 4. Run:
npx expo run:android --device
```

---

## 🎓 Learning Resources

- [Expo Dev Client Docs](https://docs.expo.dev/develop/development-builds/introduction/)
- [WatermelonDB Docs](https://watermelondb.dev/)
- [React Native Debugging](https://reactnative.dev/docs/debugging)
- [Expo Troubleshooting](https://docs.expo.dev/troubleshooting/overview/)
