# Drizzle ORM + Expo SQLite Demo

Demo ứng dụng React Native sử dụng **Drizzle ORM** với **expo-sqlite** để quản lý database SQLite local với type-safety hoàn toàn.

## Tính năng

- ✅ CRUD operations hoàn chỉnh (Create, Read, Update, Delete)
- ✅ Type-safe database queries với Drizzle ORM
- ✅ Auto migrations với drizzle-kit
- ✅ UI responsive với dark/light mode support
- ✅ Form validation và error handling
- ✅ Real-time database updates

## Tech Stack

- **Expo SDK 54** - Framework React Native
- **Expo SQLite 16** - Local database
- **Drizzle ORM 0.44** - Type-safe ORM
- **Drizzle Kit 0.31** - Migration tool
- **TypeScript 5.9** - Type safety
- **Expo Router 6** - File-based routing

## Cấu trúc dự án

```
drizzle-orm-expo-sqlite-next/
├── app/                      # Expo Router pages
│   └── (tabs)/
│       └── index.tsx         # Demo UI với CRUD operations
├── db/                       # Database layer
│   ├── schema.ts             # Database schema definitions
│   └── client.ts             # Database connection & migrations
├── drizzle/                  # Auto-generated migration files
│   ├── migrations.js         # Migrations bundle
│   ├── meta/                 # Migration metadata
│   └── *.sql                 # SQL migration files
├── components/               # Reusable components
├── constants/                # App constants
├── hooks/                    # Custom hooks
├── metro.config.js           # Metro bundler config (SQL support)
├── drizzle.config.ts         # Drizzle configuration
├── package.json              # Dependencies
└── tsconfig.json             # TypeScript config
```

## Prerequisites

Trước khi bắt đầu, đảm bảo bạn đã cài đặt:

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **npm** hoặc **yarn**
- **Expo CLI** (sẽ được cài tự động)
- **iOS Simulator** (macOS) hoặc **Android Studio** (cho Android Emulator)
- **Expo Go app** (tùy chọn, cho testing trên thiết bị thật)

### Cài đặt iOS Simulator (macOS)

```bash
xcode-select --install
```

### Cài đặt Android Emulator

Tải và cài đặt [Android Studio](https://developer.android.com/studio)

## Cài đặt

### 1. Clone repository

```bash
git clone <repository-url>
cd drizzle-orm-expo-sqlite-next
```

### 2. Cài đặt dependencies

```bash
npm install
```

### 3. Generate database migrations

```bash
npm run db:generate
```

**Lưu ý quan trọng:** Sau khi chạy lệnh này, bạn cần copy nội dung từ file SQL vào `drizzle/migrations.js` (xem phần [Migrations](#migrations) bên dưới)

## Development

### Chạy development server

```bash
# Start Expo development server
npm start

# Hoặc với clear cache
npx expo start -c
```

### Chạy trên platforms cụ thể

```bash
# iOS Simulator
npm run ios

# Android Emulator
npm run android

# Web browser
npm run web
```

### Development workflow

1. **Chỉnh sửa schema** - Sửa `db/schema.ts`
2. **Generate migration** - Chạy `npm run db:generate`
3. **Update migrations.js** - Copy SQL vào `drizzle/migrations.js`
4. **Test** - App sẽ tự động apply migrations khi khởi động

## Database Schema

Schema users được định nghĩa trong `db/schema.ts`:

```typescript
import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  age: integer('age'),
  createdAt: integer('created_at', { mode: 'timestamp' })
    .$defaultFn(() => new Date()),
});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
```

## Migrations

### Tạo migration mới

```bash
npm run db:generate
```

Lệnh này sẽ:
1. Đọc schema từ `db/schema.ts`
2. Tạo SQL migration files trong `drizzle/`
3. Update migration journal

### Cập nhật migrations.js

**Quan trọng:** Metro bundler không import `.sql` files trực tiếp. Bạn cần copy nội dung SQL vào `drizzle/migrations.js`:

```javascript
// drizzle/migrations.js
import journal from './meta/_journal.json';

const m0000 = `CREATE TABLE "users" (
  "id" integer PRIMARY KEY AUTOINCREMENT NOT NULL,
  "name" text NOT NULL,
  "email" text NOT NULL,
  "age" integer,
  "created_at" integer
);
CREATE UNIQUE INDEX "users_email_unique" ON "users" ("email");`;

export default {
  journal,
  migrations: {
    m0000
  }
}
```

### Apply migrations

Migrations tự động chạy khi app khởi động thông qua `useDrizzleMigrations()` hook trong `app/(tabs)/index.tsx`:

```typescript
const { success, error } = useDrizzleMigrations();

useEffect(() => {
  if (success) {
    loadUsers();
  }
}, [success]);
```

## API Usage

### Import database client

```typescript
import { db } from '@/db/client';
import { users, type User, type NewUser } from '@/db/schema';
import { eq } from 'drizzle-orm';
```

### Select (Query)

```typescript
// Lấy tất cả users
const allUsers = await db.select().from(users);

// Lấy user theo ID
const user = await db.select()
  .from(users)
  .where(eq(users.id, 1))
  .limit(1);

// Lấy users với điều kiện
const adults = await db.select()
  .from(users)
  .where(gte(users.age, 18));
```

### Insert

```typescript
// Insert một user
await db.insert(users).values({
  name: 'John Doe',
  email: 'john@example.com',
  age: 30,
});

// Insert nhiều users
await db.insert(users).values([
  { name: 'Alice', email: 'alice@example.com', age: 25 },
  { name: 'Bob', email: 'bob@example.com', age: 35 },
]);
```

### Update

```typescript
// Update theo ID
await db.update(users)
  .set({ name: 'Jane Doe', age: 31 })
  .where(eq(users.id, 1));

// Update nhiều records
await db.update(users)
  .set({ age: 18 })
  .where(lt(users.age, 18));
```

### Delete

```typescript
// Delete theo ID
await db.delete(users)
  .where(eq(users.id, 1));

// Delete nhiều records
await db.delete(users)
  .where(isNull(users.age));
```

## Build cho Production

### Build APK/IPA với Expo

#### 1. Cài đặt EAS CLI

```bash
npm install -g eas-cli
```

#### 2. Login vào Expo

```bash
eas login
```

#### 3. Configure build

```bash
eas build:configure
```

#### 4. Build cho Android

```bash
# Build APK (development)
eas build --platform android --profile development

# Build APK (preview)
eas build --platform android --profile preview

# Build AAB (production - cho Google Play)
eas build --platform android --profile production
```

#### 5. Build cho iOS

```bash
# Build cho simulator
eas build --platform ios --profile development

# Build cho TestFlight/App Store
eas build --platform ios --profile production
```

### Build local

#### Android (APK)

```bash
# Cài đặt local build tools
npm install -g expo-cli

# Build APK local
npx expo run:android --variant release
```

**Lưu ý:** Cần cài đặt Android Studio và configure Android SDK

#### iOS (IPA)

```bash
# Build local cho iOS
npx expo run:ios --configuration Release
```

**Lưu ý:**
- Chỉ chạy được trên macOS
- Cần Xcode và Apple Developer account

### Configure app.json cho production

```json
{
  "expo": {
    "name": "Drizzle ORM Demo",
    "slug": "drizzle-orm-expo-sqlite",
    "version": "1.0.0",
    "ios": {
      "bundleIdentifier": "com.yourcompany.drizzleormdemo",
      "buildNumber": "1"
    },
    "android": {
      "package": "com.yourcompany.drizzleormdemo",
      "versionCode": 1
    }
  }
}
```

## Scripts

```bash
# Development
npm start              # Start Expo dev server
npm run ios           # Run on iOS simulator
npm run android       # Run on Android emulator
npm run web           # Run on web browser

# Database
npm run db:generate   # Generate migrations
npm run db:push       # Push schema directly (không recommend cho production)

# Code quality
npm run lint          # Run ESLint

# Build (cần EAS CLI)
eas build --platform android
eas build --platform ios
```

## Troubleshooting

### Migration không chạy

1. Xóa app khỏi simulator/device
2. Xóa cache: `npx expo start -c`
3. Kiểm tra `drizzle/migrations.js` có đúng format không

### Database bị corrupt

```bash
# Xóa database và cache
npx expo start -c
# Xóa app và cài lại
```

### Build errors

```bash
# Clear all caches
rm -rf node_modules
rm -rf .expo
rm package-lock.json
npm install
npx expo start -c
```

### Metro bundler error với SQL files

Đảm bảo `metro.config.js` có config:

```javascript
const { getDefaultConfig } = require('expo/metro-config');
const config = getDefaultConfig(__dirname);
config.resolver.assetExts.push('sql');
module.exports = config;
```

## Best Practices

1. **Type Safety**: Luôn sử dụng inferred types từ schema
2. **Error Handling**: Wrap database operations trong try-catch
3. **Migrations**: Không bao giờ chỉnh sửa migration files đã apply
4. **Testing**: Test migrations trên development build trước khi release
5. **Backup**: Implement database backup/restore cho production apps

## Tài liệu tham khảo

- [Drizzle ORM Documentation](https://orm.drizzle.team/docs/overview)
- [Drizzle with Expo SQLite](https://orm.drizzle.team/docs/get-started-sqlite#expo-sqlite)
- [Expo SQLite Documentation](https://docs.expo.dev/versions/latest/sdk/sqlite/)
- [Expo Router Documentation](https://docs.expo.dev/router/introduction/)
- [EAS Build Documentation](https://docs.expo.dev/build/introduction/)

## Demo Features

App demo bao gồm:

- ✅ Add user form với validation
- ✅ Real-time user list
- ✅ Edit user functionality
- ✅ Delete với confirmation dialog
- ✅ Loading states
- ✅ Error handling
- ✅ Dark/Light mode support

## License

MIT

## Author

Created with Drizzle ORM + Expo SQLite
