import { boolean, pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const heroes = pgTable("heroes", {
  id: serial("id").primaryKey(),
  image: varchar("image", { length: 500 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  shortDescription: text("short_description").notNull(),
  highlightText: varchar("highlight_text", { length: 255 }).notNull(),
  isPublished: boolean("is_published").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  isDeleted: boolean("is_deleted").default(false).notNull(),
});

export type Hero = typeof heroes.$inferSelect;
export type NewHero = typeof heroes.$inferInsert;
