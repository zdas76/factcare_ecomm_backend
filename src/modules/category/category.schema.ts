import { boolean, integer, pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";


export const categories = pgTable("categories", {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 100 }).notNull().unique(),
    slug: varchar("slug", { length: 100 }).notNull().unique(),
    description: varchar("description", { length: 255 }),
    imageUrl: varchar("image_url"),
    showTop: boolean("show_top").default(false),
    sortOrder: integer("sort_order"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
    isDeleted: boolean("is_deleted").default(false),
});

export type Category = typeof categories.$inferSelect;
export type NewCategory = typeof categories.$inferInsert;