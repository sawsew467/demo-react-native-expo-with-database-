import { drizzle } from 'drizzle-orm/expo-sqlite';
import { openDatabaseSync } from 'expo-sqlite';
import { useMigrations } from 'drizzle-orm/expo-sqlite/migrator';
import * as schema from './schema';
import migrations from '../drizzle/migrations';

const expo = openDatabaseSync('db.db', { enableChangeListener: true });

export const db = drizzle(expo, { schema });

export function useDrizzleMigrations() {
  return useMigrations(db, migrations);
}
