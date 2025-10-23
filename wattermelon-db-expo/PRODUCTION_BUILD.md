# 🚀 Production Build Guide

Hướng dẫn build production cho WatermelonDB Expo app để deploy lên App Store và Google Play.

---

## 📋 Mục lục

1. [Build Local (Miễn phí)](#1-build-local-miễn-phí)
2. [Build với EAS Cloud (Khuyến nghị)](#2-build-với-eas-cloud-khuyến-nghị)
3. [Build Native trực tiếp](#3-build-native-trực-tiếp)
4. [Cấu hình Production](#cấu-hình-production)
5. [Submit lên Store](#submit-lên-store)

---

## 1. Build Local (Miễn phí)

### iOS (cần Mac + Xcode)

#### A. Build cho Testing (TestFlight/Internal)
```bash
# 1. Build production release
npx expo run:ios --configuration Release

# File .app sẽ được tạo tại:
# ios/build/Build/Products/Release-iphonesimulator/
```

#### B. Build cho App Store
```bash
# 1. Mở Xcode
open ios/wattermelondbexpo.xcworkspace

# 2. Trong Xcode:
# - Select scheme: wattermelondbexpo
# - Select "Any iOS Device"
# - Product → Archive
# - Organizer sẽ mở → Upload to App Store Connect
```

#### C. Build IPA file (Ad-hoc/Enterprise)
```bash
# 1. Configure signing trong Xcode
# 2. Archive như trên
# 3. Export → chọn Ad-hoc/Enterprise
# 4. File .ipa sẽ được export
```

---

### Android

#### A. Build APK (Testing)
```bash
# 1. Build release APK
cd android
./gradlew assembleRelease

# File APK tại:
# android/app/build/outputs/apk/release/app-release.apk
```

#### B. Build AAB (Google Play)
```bash
# 1. Generate signing key (lần đầu)
keytool -genkey -v -keystore release.keystore \
  -alias wattermelon-key -keyalg RSA -keysize 2048 -validity 10000

# 2. Configure signing
# Tạo file android/gradle.properties:
echo "WATERMELON_UPLOAD_STORE_FILE=release.keystore
WATERMELON_UPLOAD_KEY_ALIAS=wattermelon-key
WATERMELON_UPLOAD_STORE_PASSWORD=your_password
WATERMELON_UPLOAD_KEY_PASSWORD=your_password" >> android/gradle.properties

# 3. Sửa android/app/build.gradle (xem phần Config bên dưới)

# 4. Build AAB
cd android
./gradlew bundleRelease

# File AAB tại:
# android/app/build/outputs/bundle/release/app-release.aab
```

---

## 2. Build với EAS Cloud (Khuyến nghị)

EAS build trên cloud server, không cần Mac cho iOS!

### Setup EAS

```bash
# 1. Install EAS CLI
npm install -g eas-cli

# 2. Login (tạo account tại expo.dev)
eas login

# 3. Configure project
eas build:configure
```

Sẽ tạo file `eas.json`:

```json
{
  "cli": {
    "version": ">= 13.0.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "ios": {
        "simulator": false
      },
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "ios": {
        "simulator": false
      },
      "android": {
        "buildType": "aab"
      }
    }
  },
  "submit": {
    "production": {}
  }
}
```

### Build iOS với EAS

```bash
# 1. Build production (cần Apple Developer account - $99/year)
eas build --platform ios --profile production

# 2. Hoặc build preview (internal testing - FREE)
eas build --platform ios --profile preview

# EAS sẽ:
# - Build trên cloud
# - Upload lên servers
# - Trả về link download IPA
```

### Build Android với EAS

```bash
# 1. Build production AAB
eas build --platform android --profile production

# 2. Hoặc build APK cho testing
eas build --platform android --profile preview

# FREE - không cần trả tiền!
```

### Build cả hai platforms
```bash
eas build --platform all --profile production
```

---

## 3. Build Native Trực Tiếp

### iOS với Xcode

```bash
# 1. Mở workspace
open ios/wattermelondbexpo.xcworkspace

# 2. Trong Xcode:
# - Chọn Product → Scheme → Edit Scheme
# - Build Configuration → Release
# - Product → Build For → Running
# - Product → Archive

# 3. Organizer mở → Distribute App
```

### Android với Android Studio

```bash
# 1. Mở project
open -a "Android Studio" android/

# 2. Trong Android Studio:
# - Build → Generate Signed Bundle / APK
# - Chọn Android App Bundle (AAB)
# - Create new key hoặc chọn existing
# - Release build
# - Finish

# File AAB/APK sẽ được tạo
```

---

## Cấu hình Production

### 1. Update app.json

```json
{
  "expo": {
    "name": "WatermelonDB Demo",
    "slug": "wattermelon-db-expo",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/images/icon.png",
    "scheme": "wattermelondbexpo",
    "userInterfaceStyle": "automatic",
    "newArchEnabled": true,

    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.yourcompany.watermelondb",
      "buildNumber": "1",
      "infoPlist": {
        "NSCameraUsageDescription": "Mô tả nếu cần camera",
        "NSPhotoLibraryUsageDescription": "Mô tả nếu cần photos"
      }
    },

    "android": {
      "package": "com.yourcompany.watermelondb",
      "versionCode": 1,
      "permissions": [],
      "adaptiveIcon": {
        "backgroundColor": "#E6F4FE",
        "foregroundImage": "./assets/images/android-icon-foreground.png"
      }
    },

    "extra": {
      "eas": {
        "projectId": "your-project-id"
      }
    }
  }
}
```

### 2. Android Signing Config

Tạo/sửa `android/app/build.gradle`:

```gradle
android {
    ...

    signingConfigs {
        release {
            if (project.hasProperty('WATERMELON_UPLOAD_STORE_FILE')) {
                storeFile file(WATERMELON_UPLOAD_STORE_FILE)
                storePassword WATERMELON_UPLOAD_STORE_PASSWORD
                keyAlias WATERMELON_UPLOAD_KEY_ALIAS
                keyPassword WATERMELON_UPLOAD_KEY_PASSWORD
            }
        }
    }

    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
            proguardFiles getDefaultProguardFile('proguard-android.txt'), 'proguard-rules.pro'
        }
    }
}
```

### 3. ProGuard Rules (Android)

Tạo `android/app/proguard-rules.pro`:

```proguard
# WatermelonDB
-keep class com.nozbe.watermelondb.** { *; }
-dontwarn com.nozbe.watermelondb.**

# JSI
-keep class com.facebook.jni.** { *; }

# Hermes
-keep class com.facebook.hermes.** { *; }
```

---

## Submit lên Store

### iOS - App Store Connect

```bash
# Cách 1: Dùng EAS
eas submit --platform ios --profile production

# Cách 2: Dùng Xcode
# - Archive trong Xcode
# - Organizer → Distribute App → Upload to App Store Connect
# - Đợi Apple review (1-3 ngày)
```

### Android - Google Play Console

```bash
# Cách 1: Dùng EAS
eas submit --platform android --profile production

# Cách 2: Manual upload
# - Vào play.google.com/console
# - Tạo app mới
# - Production → Create new release
# - Upload AAB file
# - Fill out store listing, pricing, etc.
# - Submit for review (vài giờ)
```

---

## Checklist Production

### Trước khi build:

- [ ] Update version/build number trong app.json
- [ ] Update bundleIdentifier (iOS) và package (Android)
- [ ] Configure signing certificates
- [ ] Test app kỹ trên device thật
- [ ] Remove console.log statements
- [ ] Update app icons và splash screen
- [ ] Configure privacy permissions (iOS Info.plist)
- [ ] Test database migrations
- [ ] Setup error tracking (Sentry, etc.)
- [ ] Setup analytics (nếu cần)

### iOS specific:

- [ ] Apple Developer account ($99/year)
- [ ] Certificates và provisioning profiles
- [ ] App Store Connect listing
- [ ] Screenshots (6.5", 6.7", 12.9")
- [ ] Privacy policy URL

### Android specific:

- [ ] Google Play Console account ($25 one-time)
- [ ] Signing keystore (BACKUP!)
- [ ] Store listing
- [ ] Screenshots (phone, tablet, TV)
- [ ] Privacy policy URL

---

## Scripts Tiện Ích

Thêm vào `package.json`:

```json
{
  "scripts": {
    "build:ios:local": "expo run:ios --configuration Release",
    "build:android:apk": "cd android && ./gradlew assembleRelease",
    "build:android:aab": "cd android && ./gradlew bundleRelease",
    "build:eas:ios": "eas build --platform ios --profile production",
    "build:eas:android": "eas build --platform android --profile production",
    "build:eas:all": "eas build --platform all --profile production",
    "submit:ios": "eas submit --platform ios",
    "submit:android": "eas submit --platform android",
    "version:bump": "npm version patch && git push && git push --tags"
  }
}
```

---

## Chi phí

### EAS Build (expo.dev/pricing)

| Plan | Giá | iOS Builds | Android Builds |
|------|-----|-----------|----------------|
| Free | $0 | 30/month | Unlimited |
| Production | $29/month | Unlimited | Unlimited |
| Enterprise | Custom | Unlimited | Unlimited |

### Store Fees

- **Apple App Store**: $99/năm (required)
- **Google Play Store**: $25 (one-time)

### Local Build

- **Miễn phí** nhưng:
  - iOS cần Mac + Xcode
  - Cần config signing certificates
  - Build time lâu hơn

---

## Khuyến nghị

### Cho Developer cá nhân:

1. **Development**: Build local (`npm run ios`/`npm run android`)
2. **Testing**: EAS Preview builds (FREE)
3. **Production**:
   - iOS: EAS build (cần $99 Apple Developer)
   - Android: Local AAB build (FREE)

### Cho Team/Company:

1. **EAS Production plan** ($29/month)
2. Continuous delivery pipeline
3. OTA updates với Expo Updates
4. Monitoring với Sentry/Firebase

---

## Troubleshooting

### iOS build fails

```bash
# 1. Clean build
cd ios
rm -rf build
pod deintegrate
pod install
cd ..

# 2. Rebuild
npx expo run:ios --configuration Release
```

### Android build fails

```bash
# 1. Clean build
cd android
./gradlew clean
cd ..

# 2. Clear caches
rm -rf android/app/build
rm -rf android/.gradle

# 3. Rebuild
cd android
./gradlew assembleRelease
```

### Signing issues

```bash
# iOS: Regenerate certificates
# Android: Check keystore path và passwords
```

---

## Resources

- [EAS Build Docs](https://docs.expo.dev/build/introduction/)
- [iOS Deployment Guide](https://docs.expo.dev/distribution/app-stores/)
- [Android Deployment Guide](https://docs.expo.dev/distribution/app-stores/)
- [App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- [Google Play Policies](https://play.google.com/about/developer-content-policy/)
