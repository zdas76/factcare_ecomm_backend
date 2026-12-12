import { boolean, integer, pgTable, serial, varchar } from "drizzle-orm/pg-core";
import { categories } from "../category/category.schema";

export const subCategories = pgTable("sub_categories", {
    id: serial("id").primaryKey(),
    parentId: integer("parent_id")
        .notNull()
        .references(() => categories.id),
    name: varchar("name", { length: 100 }).notNull(),
    slug: varchar("slug", { length: 100 }).notNull(),
    description: varchar("description", { length: 255 }),
    imageUrl: varchar("image_url"),
    sortOrder: integer("sort_order"),
    isActive: boolean("is_active").default(true).notNull(),
    isDeleted: boolean("is_deleted").default(false).notNull(),
});

export type SubCategory = typeof subCategories.$inferSelect;
export type NewSubCategory = typeof subCategories.$inferInsert;