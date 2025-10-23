# Quick Start Guide

Hướng dẫn nhanh để chạy project trong 5 phút.

## Bước 1: Cài đặt

```bash
# Clone và di chuyển vào thư mục
cd drizzle-orm-expo-sqlite-next

# Cài dependencies
npm install
```

## Bước 2: Chạy app

```bash
# iOS (macOS only)
npm run ios

# Android
npm run android

# Web
npm run web
```

Đơn giản vậy thôi! App sẽ tự động:
- Khởi tạo database SQLite
- Chạy migrations
- Sẵn sàng để test CRUD operations

## Test features

1. **Add User**: Điền form và nhấn "Add User"
2. **Edit User**: Nhấn nút "Edit" trên user card
3. **Delete User**: Nhấn nút "Delete"
4. **View List**: Tự động cập nhật sau mỗi thay đổi

## Thêm schema mới

### 1. Sửa schema

```typescript
// db/schema.ts
export const posts = sqliteTable('posts', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  content: text('content'),
  userId: integer('user_id').references(() => users.id),
});
```

### 2. Generate migration

```bash
npm run db:generate
```

### 3. Copy SQL vào migrations.js

Mở file SQL mới trong `drizzle/` và copy nội dung vào `drizzle/migrations.js`:

```javascript
// drizzle/migrations.js
const m0001 = `CREATE TABLE "posts" (
  "id" integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  "title" text NOT NULL,
  "content" text,
  "user_id" integer
);`;

export default {
  journal,
  migrations: {
    m0000,
    m0001  // thêm migration mới
  }
}
```

### 4. Restart app

```bash
npx expo start -c
```

Done! Schema mới đã được apply.

## Build APK/IPA

### Cài EAS

```bash
npm install -g eas-cli
eas login
eas build:configure
```

### Build

```bash
# Android APK
eas build --platform android --profile preview

# iOS TestFlight
eas build --platform ios --profile production
```

File APK/IPA sẽ được build trên cloud và download về.

## Troubleshooting

### Lỗi "no such table"

```bash
# Xóa app và cache
npx expo start -c
# Xóa app từ simulator
# Chạy lại
```

### Metro bundler lỗi

```bash
# Clear everything
rm -rf node_modules .expo package-lock.json
npm install
npx expo start -c
```

### Build lỗi

Kiểm tra `app.json` có đầy đủ:
- `ios.bundleIdentifier`
- `android.package`
- Version numbers

## Next Steps

- Đọc [README.md](./README.md) để biết chi tiết
- Xem [DRIZZLE_DEMO.md](./DRIZZLE_DEMO.md) để hiểu về Drizzle ORM
- Tham khảo [Drizzle Docs](https://orm.drizzle.team/docs/overview)

## Common Commands

```bash
npm start              # Dev server
npm run ios           # iOS simulator
npm run android       # Android emulator
npm run db:generate   # Generate migrations
npm run lint          # Check code
npx expo start -c     # Clear cache
```

Happy coding!
