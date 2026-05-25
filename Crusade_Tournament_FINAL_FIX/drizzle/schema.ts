import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, json } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Tournament settings table - stores all configurable site settings
 */
export const tournamentSettings = mysqlTable("tournament_settings", {
  id: int("id").autoincrement().primaryKey(),
  tournamentName: varchar("tournament_name", { length: 255 }).default("The Crusade Tournament").notNull(),
  countdownDate: timestamp("countdown_date").notNull(), // UTC timestamp for July 15, 2026 4:30 PM EST
  tebexUrl: text("tebex_url"),
  googleFormsUrl: text("google_forms_url"),
  discordUrl: text("discord_url"),
  maxClanSize: int("max_clan_size").default(8).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type TournamentSettings = typeof tournamentSettings.$inferSelect;
export type InsertTournamentSettings = typeof tournamentSettings.$inferInsert;

/**
 * Teams table - stores clan/team information
 */
export const teams = mysqlTable("teams", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  type: mysqlEnum("type", ["clan", "solo"]).notNull(), // clan or solo player
  memberCount: int("member_count").default(1).notNull(),
  description: text("description"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Team = typeof teams.$inferSelect;
export type InsertTeam = typeof teams.$inferInsert;

/**
 * Team members table - stores individual player information within teams
 */
export const teamMembers = mysqlTable("team_members", {
  id: int("id").autoincrement().primaryKey(),
  teamId: int("team_id").notNull(),
  playerName: varchar("player_name", { length: 255 }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type TeamMember = typeof teamMembers.$inferSelect;
export type InsertTeamMember = typeof teamMembers.$inferInsert;

/**
 * Applications table - tracks players who have applied via Google Forms
 */
export const applications = mysqlTable("applications", {
  id: int("id").autoincrement().primaryKey(),
  teamId: int("team_id"),
  email: varchar("email", { length: 320 }).notNull(),
  playerName: varchar("player_name", { length: 255 }).notNull(),
  formSubmittedAt: timestamp("form_submitted_at"),
  emailConfirmedAt: timestamp("email_confirmed_at"),
  status: mysqlEnum("status", ["pending", "confirmed", "rejected"]).default("pending").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Application = typeof applications.$inferSelect;
export type InsertApplication = typeof applications.$inferInsert;

/**
 * Content blocks table - stores home section content (text + image)
 */
export const contentBlocks = mysqlTable("content_blocks", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  imageUrl: text("image_url"), // URL to uploaded image in storage
  imageKey: varchar("image_key", { length: 255 }), // Storage key for the image
  order: int("order").default(0).notNull(), // For ordering blocks on home page
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type ContentBlock = typeof contentBlocks.$inferSelect;
export type InsertContentBlock = typeof contentBlocks.$inferInsert;
