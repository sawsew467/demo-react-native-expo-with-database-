# 🚀 Quick Start - WatermelonDB Expo Demo

## TL;DR - Chạy ngay

```bash
# Lần đầu tiên (build native - 2-5 phút)
npm run ios        # Mac với Xcode
# HOẶC
npm run android    # Windows/Mac/Linux với Android Studio

# Những lần sau (chỉ cần 10 giây)
npm run dev        # Khởi động dev server
# Nhấn 'i' cho iOS hoặc 'a' cho Android
```

---

## 📋 NPM Scripts Có Sẵn

### Development (Hàng ngày)
```bash
npm run dev           # Start dev server (KHUYẾN NGHỊ)
npm run dev:clear     # Start dev server + clear cache
npm start             # Start Expo server thông thường
```

### Build Native (Lần đầu hoặc khi đổi native code)
```bash
npm run ios           # Build & run iOS simulator
npm run android       # Build & run Android emulator
npm run ios:device    # Build & run trên iPhone thật
npm run android:device # Build & run trên Android thật
```

### Prebuild (Khi đổi config/plugins)
```bash
npm run prebuild       # Prebuild native folders
npm run prebuild:clean # Clean prebuild native folders
```

### Maintenance
```bash
npm run clean         # Xóa builds và cache
npm run clean:cache   # Chỉ xóa cache
npm run lint          # Check code quality
```

---

## 🎯 Workflow Đơn Giản

### Lần đầu tiên
```bash
# 1. Build native app
npm run ios  # hoặc android

# 2. Đợi 2-5 phút
# 3. App tự động mở và chạy
```

### Hàng ngày
```bash
# 1. Mở dev server
npm run dev

# 2. Nhấn 'i' hoặc 'a' để mở app

# 3. Code bình thường, save file → tự động reload!
```

### Khi gặp lỗi
```bash
# Option 1: Clear cache
npm run dev:clear

# Option 2: Clean và rebuild
npm run clean
npm install
npm run ios  # hoặc android
```

---

## 📱 App Features

Demo này có sẵn:
- ✅ Thêm bài viết (title + body)
- ✅ Hiển thị danh sách bài viết
- ✅ Xóa bài viết
- ✅ Real-time updates (reactive)
- ✅ SQLite local storage
- ✅ Fast Refresh enabled

---

## 🔍 Files Quan Trọng

```
database/
├── models/         # Post & Comment models
├── schemas/        # Database schema
├── DatabaseProvider.tsx
└── index.ts        # Database config

app/(tabs)/
└── index.tsx       # UI demo (thay đổi ở đây!)

app.json            # Expo config
babel.config.js     # Babel setup
plugins/            # WatermelonDB native config
```

---

## 💡 Tips

1. **Keep dev server running**: Để `npm run dev` chạy liên tục
2. **Fast Refresh**: Tự động reload khi save file
3. **Manual reload**: Nhấn `r` trong terminal
4. **Debug**: Cmd+D (iOS) hoặc Cmd+M (Android) → Debug menu

---

## 📚 Đọc thêm

- `DEVELOPMENT_GUIDE.md` - Hướng dẫn chi tiết workflow
- `WATERMELONDB_SETUP.md` - Setup và architecture
- [WatermelonDB Docs](https://watermelondb.dev/)
- [Expo Dev Builds](https://docs.expo.dev/develop/development-builds/)

---

## ❓ Troubleshooting

### "Cannot read property 'initializeJSI'"
→ Chạy `npm run ios` hoặc `npm run android` (phải build native!)

### Metro không connect
→ Chạy `npm run dev:clear`

### App bị crash
→ Xem logs trong Metro terminal

### Rebuild từ đầu
```bash
npm run clean
npm install
npm run prebuild:clean
npm run ios  # hoặc android
```

---

**Happy coding! 🎉**
