// This file is required for Expo/React Native SQLite migrations - https://orm.drizzle.team/quick-sqlite/expo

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
  