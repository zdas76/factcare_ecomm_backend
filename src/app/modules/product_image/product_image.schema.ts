import { integer, pgTable, serial, varchar } from "drizzle-orm/pg-core";
import { products } from "../../db/schema/products.schema";

export const productImages = pgTable("product_images", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").notNull(),
  // .references(() => products.id, { onDelete: "cascade" }),
  altText: varchar("alt_text", { length: 255 }).notNull(),
  sort: integer("sort").notNull().default(0),
  largeImg: varchar("large_img").notNull(),
  thumbImg: varchar("thumb_img").notNull(),
});

export type ProductImage = typeof productImages.$inferSelect;
export type NewProductImage = typeof productImages.$inferInsert;
