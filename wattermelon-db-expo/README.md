# WatermelonDB + Expo Demo 🍉

Demo app sử dụng **WatermelonDB** (reactive SQLite database) với **Expo** (React Native framework).

> ⚠️ **Lưu ý**: WatermelonDB yêu cầu native modules, không thể chạy với Expo Go. Phải build Development Client!

## 🚀 Quick Start

```bash
# Lần đầu tiên - Build native app (2-5 phút)
npm install
npm run ios        # Mac với Xcode
# HOẶC
npm run android    # Windows/Mac/Linux với Android Studio

# Những lần sau - Chỉ cần dev server (10 giây)
npm run dev
# Nhấn 'i' cho iOS hoặc 'a' cho Android
```

## ✨ Features

- ✅ **WatermelonDB** - Reactive SQLite database
- ✅ **CRUD Operations** - Create, Read, Update, Delete posts
- ✅ **Real-time Updates** - UI tự động cập nhật khi data thay đổi
- ✅ **Offline-first** - Data lưu local trên device
- ✅ **Fast & Performant** - JSI (JavaScript Interface) enabled
- ✅ **TypeScript** - Type-safe code

## 📱 Demo App

App demo quản lý bài viết với:
- Thêm bài viết (title + body)
- Hiển thị danh sách bài viết
- Xóa bài viết với confirmation
- Sắp xếp theo thời gian mới nhất
- Real-time reactive updates

## 📦 Tech Stack

- **React Native 0.81** - Mobile framework
- **Expo SDK 54** - Development platform
- **WatermelonDB 0.28** - Reactive database
- **TypeScript** - Type safety
- **Expo Router** - File-based routing
- **Hermes** - JavaScript engine với JSI

## 📂 Project Structure

```
database/
├── models/              # Database models
│   ├── Post.ts         # Post model với decorators
│   ├── Comment.ts      # Comment model
│   └── index.ts
├── schemas/            # Database schemas
│   └── index.ts        # Table definitions
├── DatabaseProvider.tsx # React context wrapper
└── index.ts            # Database initialization

app/
├── (tabs)/
│   ├── index.tsx       # Home screen với CRUD demo
│   └── explore.tsx     # Explore screen
├── _layout.tsx         # Root layout với DatabaseProvider
└── modal.tsx

plugins/
└── watermelondb-plugin.js # Custom Expo config plugin
```

## 🛠️ Available Scripts

```bash
# Development
npm run dev              # Start dev server (recommended)
npm run dev:clear        # Start với clear cache

# Build Native
npm run ios              # Build & run iOS
npm run android          # Build & run Android
npm run ios:device       # Build cho iPhone thật
npm run android:device   # Build cho Android device

# Maintenance
npm run prebuild         # Prebuild native folders
npm run prebuild:clean   # Clean prebuild
npm run clean            # Clean all builds
npm run lint             # Lint code
```

## 📚 Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Quick start guide
- **[DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)** - Daily development workflow
- **[WATERMELONDB_SETUP.md](./WATERMELONDB_SETUP.md)** - Setup & architecture
- **[PRODUCTION_BUILD.md](./PRODUCTION_BUILD.md)** - Production build guide
- **[PRODUCTION_QUICKSTART.md](./PRODUCTION_QUICKSTART.md)** - Production quick reference
- **[IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)** - Implementation summary (EN/VI)
- **[COMPARISON.md](./COMPARISON.md)** - WatermelonDB vs Pure Expo comparison

## 🔧 Requirements

- Node.js 18+
- npm hoặc yarn
- **iOS**: macOS với Xcode 15+
- **Android**: Android Studio với JDK 17+

## ❓ FAQ

**Q: Có thể chạy với Expo Go không?**
A: Không. WatermelonDB cần native modules, phải build Development Client.

**Q: Khi nào cần rebuild native app?**
A: Khi thay đổi database schema, cài native modules mới, hoặc sửa app.json/babel.config.js

**Q: Làm sao để dev nhanh hàng ngày?**
A: Chỉ cần `npm run dev`, sau đó save file → Fast Refresh tự động reload!

## 🐛 Troubleshooting

```bash
# Lỗi "initializeJSI"
npm run ios  # Phải build native!

# Metro không connect
npm run dev:clear

# Rebuild từ đầu
npm run clean && npm install && npm run prebuild:clean && npm run ios
```

## 📖 Learn More

- [WatermelonDB Documentation](https://watermelondb.dev/)
- [Expo Development Builds](https://docs.expo.dev/develop/development-builds/introduction/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [React Native](https://reactnative.dev/)

## 📝 License

MIT
