import {
  boolean,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";
import { timestampsColumns } from "./conventions";

/**
 * Akun pengguna MLBB Master Guide.
 * Role: "OWNER" (akses penuh seumur hidup), "ADMIN", atau "USER".
 */
export const appUsers = pgTable(
  "app_users",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    email: varchar("email", { length: 255 }).notNull(),
    displayName: varchar("display_name", { length: 120 }).notNull(),
    passwordHash: text("password_hash").notNull(),
    role: varchar("role", { length: 24 }).notNull().default("USER"),
    ...timestampsColumns,
  },
  (table) => [
    uniqueIndex("app_users_email_uidx").on(table.email),
    index("app_users_role_idx").on(table.role),
  ],
);

/**
 * Sesi login server-side (cookie HttpOnly menyimpan raw token; DB hanya menyimpan SHA-256 hash).
 * `previewFreeMode` khusus akun OWNER/ADMIN untuk menguji tampilan paywall user gratis dalam 1 klik.
 */
export const userSessions = pgTable(
  "user_sessions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => appUsers.id, { onDelete: "cascade" }),
    tokenHash: varchar("token_hash", { length: 128 }).notNull(),
    previewFreeMode: boolean("preview_free_mode").notNull().default(false),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    uniqueIndex("user_sessions_token_hash_uidx").on(table.tokenHash),
    index("user_sessions_user_id_idx").on(table.userId),
    index("user_sessions_expires_at_idx").on(table.expiresAt),
  ],
);

/**
 * Riwayat & status langganan Pro/VIP pengguna.
 * planCode: "PRO_MONTHLY" (30 hari) | "PRO_SEASON" (90 hari) | "VIP_LIFETIME"
 * status: "ACTIVE" | "PENDING" | "EXPIRED" | "CANCELED"
 * provider: "SANDBOX" | "MIDTRANS" | "XENDIT" | "OWNER_GRANT"
 */
export const userSubscriptions = pgTable(
  "user_subscriptions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => appUsers.id, { onDelete: "cascade" }),
    planCode: varchar("plan_code", { length: 32 }).notNull(),
    status: varchar("status", { length: 24 }).notNull().default("PENDING"),
    provider: varchar("provider", { length: 32 }).notNull().default("SANDBOX"),
    externalOrderId: varchar("external_order_id", { length: 128 }),
    amountIdr: integer("amount_idr").notNull().default(0),
    startsAt: timestamp("starts_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    note: varchar("note", { length: 255 }),
    ...timestampsColumns,
  },
  (table) => [
    uniqueIndex("user_subscriptions_external_order_uidx").on(
      table.externalOrderId,
    ),
    index("user_subscriptions_user_status_idx").on(table.userId, table.status),
    index("user_subscriptions_expires_at_idx").on(table.expiresAt),
  ],
);
