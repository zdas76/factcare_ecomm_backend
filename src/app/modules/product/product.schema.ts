import { relations } from "drizzle-orm";
import { pgTable, varchar, text, integer, numeric, boolean, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { productImages } from "../product_image/product_image.schema";
import { subCategories } from "../subCategor/subCategor.schema";
import { units } from "../unit/unit.schema";

export const productTypeEnum = pgEnum("product_type", [
    "simple",
    "variable",
]);
export const productStatusEnum = pgEnum("product_status", [
    "published",
    "unpublished",
    "draft",
]);
export const productStockEnum = pgEnum("product_stock", [
    "in_stock",
    "out_of_stock",
    "upcoming",
]);
// Products Table
export const products = pgTable("products", {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    name: varchar("name", { length: 255 }).notNull().unique(),
    made_in: varchar("made_in", { length: 255 }),
    description: text("description"),
    short_description: text("short_description"),
    sub_category_id: integer("sub_category_id").notNull(),
    product_type: productTypeEnum("product_type").default("simple").notNull(),
    status: productStatusEnum("status").default("unpublished").notNull(),
    stock: productStockEnum("stock").default("upcoming").notNull(),
    unit_id: integer("unit_id").notNull(),
    mrp: numeric("mrp", { precision: 12, scale: 2, mode: "number" }),
    sale_price: numeric("sale_price", { precision: 12, scale: 2, mode: "number" }).notNull(),
    offer_price: numeric("offer_price", { precision: 12, scale: 2, mode: "number" }),
    meta_title: varchar("meta_title", { length: 255 }),
    warning: varchar("warning", { length: 255 }),
    meta_description: varchar("meta_description", { length: 255 }),
    slug: varchar("slug", { length: 255 }).notNull().unique(),
    sku: varchar("sku", { length: 100 }).unique(),
    is_deleted: boolean("is_deleted").default(false).notNull(),
    created_at: timestamp("created_at").defaultNow().notNull(),
    updated_at: timestamp("updated_at").defaultNow().notNull(),
});
export const productRelations = relations(products, ({ many, one }) => ({
    images: many(productImages),

    subCategory: one(subCategories, {
        fields: [products.sub_category_id],
        references: [subCategories.id]
    }),

    unit: one(units, {
        fields: [products.unit_id],
        references: [units.id]
    })
})
)

// Types
export type TProduct = typeof products.$inferSelect;
export type TCreateProduct = typeof products.$inferInsert;
