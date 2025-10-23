# Drizzle ORM + Expo SQLite Demo

Demo ứng dụng React Native sử dụng Drizzle ORM với expo-sqlite để quản lý database SQLite.

## Tính năng

- CRUD operations hoàn chỉnh (Create, Read, Update, Delete)
- Type-safe database queries với Drizzle ORM
- Auto migrations với drizzle-kit
- UI responsive với dark/light mode support
- Form validation và error handling

## Cấu trúc dự án

```
drizzle-orm-expo-sqlite-next/
├── db/
│   ├── schema.ts         # Database schema definitions
│   └── client.ts         # Database connection và migrations
├── drizzle/              # Auto-generated migration files
├── app/
│   └── (tabs)/
│       └── index.tsx     # Demo UI với CRUD operations
└── drizzle.config.ts     # Drizzle configuration
```

## Database Schema

Schema users được định nghĩa trong `db/schema.ts`:

```typescript
export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  age: integer('age'),
  createdAt: integer('created_at', { mode: 'timestamp' }).$defaultFn(() => new Date()),
});
```

## Cách sử dụng

### 1. Cài đặt dependencies

```bash
npm install
```

### 2. Generate migrations

```bash
npm run db:generate
```

### 3. Chạy ứng dụng

```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## API Usage

### Import database client

```typescript
import { db } from '@/db/client';
import { users } from '@/db/schema';
```

### Select all users

```typescript
const allUsers = await db.select().from(users);
```

### Insert a new user

```typescript
await db.insert(users).values({
  name: 'John Doe',
  email: 'john@example.com',
  age: 30,
});
```

### Update a user

```typescript
import { eq } from 'drizzle-orm';

await db.update(users)
  .set({ name: 'Jane Doe' })
  .where(eq(users.id, 1));
```

### Delete a user

```typescript
await db.delete(users).where(eq(users.id, 1));
```

## Migrations

Drizzle ORM tự động tạo và quản lý migrations:

1. Sửa schema trong `db/schema.ts`
2. Chạy `npm run db:generate` để tạo migration files
3. Migrations sẽ tự động chạy khi app khởi động qua `useDrizzleMigrations()` hook

## Tài liệu tham khảo

- [Drizzle ORM Documentation](https://orm.drizzle.team/docs/overview)
- [Expo SQLite Documentation](https://docs.expo.dev/versions/latest/sdk/sqlite/)
- [Drizzle with Expo SQLite](https://orm.drizzle.team/docs/get-started-sqlite#expo-sqlite)
