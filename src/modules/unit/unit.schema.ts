import { pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";

export const units = pgTable("units", {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 100 }).notNull().unique(),
    isDeleted: varchar("is_deleted", { length: 5 }).default("false").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export type Unit = typeof units.$inferSelect;
export type NewUnit = typeof units.$inferInsert;