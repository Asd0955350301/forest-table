import { sqliteTable, text, integer, uniqueIndex } from 'drizzle-orm/sqlite-core';
export const profiles=sqliteTable('profiles',{id:text('id').primaryKey(),name:text('name').notNull(),animal:text('animal').notNull().default('bear')});
export const rooms=sqliteTable('rooms',{id:text('id').primaryKey(),name:text('name').notNull(),owner:text('owner').notNull(),invite:text('invite').notNull(),created:text('created').notNull()});
export const members=sqliteTable('members',{user:text('user').primaryKey(),room:text('room').notNull(),slot:integer('slot').notNull(),joined:text('joined').notNull()},t=>[uniqueIndex('room_slot').on(t.room,t.slot)]);
export const meals=sqliteTable('meals',{id:text('id').primaryKey(),user:text('user').notNull(),room:text('room').notNull(),date:text('date').notNull(),type:text('type').notNull(),items:text('items').notNull(),photos:text('photos').notNull(),created:text('created').notNull()});
export const checkins=sqliteTable('checkins',{id:text('id').primaryKey(),user:text('user').notNull(),room:text('room').notNull(),date:text('date').notNull(),complete:integer('complete').notNull()});
export const analysisUsage=sqliteTable('analysis_usage',{id:text('id').primaryKey(),count:integer('count').notNull()});
export const analysisCache=sqliteTable('analysis_cache',{id:text('id').primaryKey(),value:text('value').notNull()});
export const visitorSessions=sqliteTable('visitor_sessions',{token:text('token').primaryKey(),user:text('user').notNull(),expires:text('expires').notNull()});
