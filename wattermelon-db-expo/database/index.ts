import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import { Platform } from 'react-native';

import { schema } from './schemas';
import { Post, Comment } from './models';

const adapter = new SQLiteAdapter({
  schema,
  // JSI only works on iOS/Android, not web
  jsi: Platform.OS !== 'web',
  onSetUpError: (error) => {
    console.error('Database setup error:', error);
  },
});

export const database = new Database({
  adapter,
  modelClasses: [Post, Comment],
});
