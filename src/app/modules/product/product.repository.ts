
import { desc, eq, or } from "drizzle-orm";
import { db } from "../../db";
import { products } from "./product.schema";
import { TCreateProduct } from "./product.validation";
import { subCategories } from "../subCategor/subCategor.schema";
import { units } from "../unit/unit.schema";
import { productImages } from "../product_image/product_image.schema";

export const findProductByNameAndSlug = async (name?: string, slug?: string) => {
    const conditions = [];
    if (name) {
        conditions.push(eq(products.name, name));
    }
    if (slug) {
        conditions.push(eq(products.slug, slug));
    }
    if (conditions.length === 0) return null;
    const [result] = await db.select().from(products).where(or(...conditions))
    return result || null;
}

export const createProduct = async (data: TCreateProduct) => {
    const [result] = await db.insert(products).values(data).returning();
    return result || null;
}

export const getAllProduct = async () => {
    const result = await db.select().from(products).where(
        eq(products.is_deleted, false)
    ).orderBy(desc(products.created_at))
        .leftJoin(
            subCategories,
            eq(products.sub_category_id, subCategories.id)
        )
        .leftJoin(
            units,
            eq(products.unit_id, units.id)
        ).leftJoin(
            productImages,
            eq(products.id, productImages.productId),
        )
    return result;
}
export const getProductById = async (id: number) => {
    const [result] = await db.select().from(products).where(
        or(
            eq(products.is_deleted, false),
            eq(products.id, id)
        )
    )
    if (!result) {
        throw new Error("product not found")
    }
    return result;
}


export const productRepository = {
    findProductByNameAndSlug,
    createProduct,
    getAllProduct,
    getProductById
}