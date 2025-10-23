# 🚀 Production Build - Quick Reference

## TL;DR - Build Production

### Option 1: Local Build (FREE)

**iOS** (cần Mac + Xcode):
```bash
npm run build:ios:release
# Sau đó archive trong Xcode
```

**Android APK** (testing):
```bash
npm run build:android:apk
# File: android/app/build/outputs/apk/release/app-release.apk
```

**Android AAB** (Google Play):
```bash
npm run build:android:aab
# File: android/app/build/outputs/bundle/release/app-release.aab
```

---

### Option 2: EAS Cloud Build (KHUYẾN NGHỊ)

```bash
# 1. Setup (chỉ lần đầu)
npm install -g eas-cli
eas login
eas build:configure

# 2. Build production
npm run build:eas:ios       # iOS
npm run build:eas:android   # Android
npm run build:eas:all       # Cả hai

# 3. Submit to stores
npm run submit:ios
npm run submit:android
```

---

## 📱 Quick Commands

### Development
```bash
npm run dev              # Development server
npm run ios              # Build & run debug
npm run android          # Build & run debug
```

### Production Builds
```bash
npm run build:ios:release       # iOS release local
npm run build:android:apk       # Android APK
npm run build:android:aab       # Android AAB (Play Store)
npm run build:eas:ios           # iOS on EAS cloud
npm run build:eas:android       # Android on EAS cloud
npm run build:eas:all           # Both platforms on EAS
npm run build:eas:preview       # Preview builds (testing)
```

### Version Management
```bash
npm run version:patch    # 1.0.0 → 1.0.1
npm run version:minor    # 1.0.0 → 1.1.0
npm run version:major    # 1.0.0 → 2.0.0
```

### Submit to Stores
```bash
npm run submit:ios       # Submit to App Store
npm run submit:android   # Submit to Google Play
```

---

## 🎯 Build Flow

### Lần đầu tiên

#### iOS (App Store)
```bash
# 1. Cần Apple Developer account ($99/year)
# 2. Configure bundle identifier trong app.json
# 3. Build
npm run build:eas:ios

# 4. Submit
npm run submit:ios
```

#### Android (Google Play)
```bash
# 1. Cần Google Play Console ($25 one-time)
# 2. Configure package name trong app.json
# 3. Build
npm run build:eas:android

# 4. Submit
npm run submit:android
```

---

## 📋 Pre-Build Checklist

### Must Do:
- [ ] Update version trong `app.json`
- [ ] Update `bundleIdentifier` (iOS) trong `app.json`
- [ ] Update `package` (Android) trong `app.json`
- [ ] Test app kỹ trên device thật
- [ ] Remove `console.log` debug statements
- [ ] Update app icon và splash screen
- [ ] Test database migrations

### iOS Specific:
- [ ] Apple Developer account
- [ ] Bundle identifier registered
- [ ] App Store Connect app created
- [ ] Screenshots prepared
- [ ] Privacy policy URL

### Android Specific:
- [ ] Google Play Console account
- [ ] Package name unique
- [ ] Signing key generated (backup!)
- [ ] Store listing prepared
- [ ] Screenshots prepared
- [ ] Privacy policy URL

---

## 💰 Costs

| Service | Cost | Note |
|---------|------|------|
| EAS Free | $0 | 30 iOS builds/month, unlimited Android |
| EAS Production | $29/month | Unlimited builds both platforms |
| Apple Developer | $99/year | Required for App Store |
| Google Play | $25 | One-time fee |
| Local Build | FREE | Cần Mac cho iOS |

---

## 🔧 Troubleshooting

### Build fails
```bash
# Clean everything
npm run clean
npm install
npm run prebuild:clean

# Try again
npm run build:eas:all
```

### Version issues
```bash
# Bump version
npm run version:patch

# Update in app.json manually if needed
```

### EAS authentication
```bash
eas logout
eas login
```

---

## 📚 Đọc thêm

Xem **PRODUCTION_BUILD.md** cho hướng dẫn chi tiết:
- Android signing configuration
- iOS certificates setup
- Store submission process
- ProGuard rules
- Advanced configurations

---

## 🎓 Recommended Workflow

### For Solo Developers:
1. **Development**: Local (`npm run dev`)
2. **Testing**: EAS preview builds
3. **Production**: EAS production builds
4. **Updates**: OTA with Expo Updates

### For Teams:
1. **CI/CD**: Integrate EAS with GitHub Actions
2. **Staging**: EAS preview profile
3. **Production**: EAS production profile
4. **Monitoring**: Sentry + Firebase Analytics

---

## 🚀 Quick Production Deploy

```bash
# Complete workflow
npm run version:patch           # Bump version
npm run build:eas:all          # Build both platforms
npm run submit:ios             # Submit to App Store
npm run submit:android         # Submit to Google Play
```

Done! App sẽ được review và phát hành sau 1-3 ngày (iOS) hoặc vài giờ (Android).
