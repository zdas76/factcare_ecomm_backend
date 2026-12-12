import {
  and,
  asc,
  count,
  desc,
  eq,
  gte,
  ilike,
  isNull,
  lte,
  type SQL,
} from "drizzle-orm";

import { db } from "../../db";

import { products } from "../../db/schema/products.schema";

import type { NewProduct, ProductQuery } from "./product.types";

const activeProductCondition = isNull(products.deletedAt);

// Create product
export const createProduct = async (data: NewProduct) => {
  const [product] = await db.insert(products).values(data).returning();

  return product;
};

// Get all products with filters and pagination
export const findAllProducts = async (query: ProductQuery) => {
  const {
    page = 1,
    limit = 10,
    search,
    categoryId,
    brandId,
    minPrice,
    maxPrice,
    isActive,
    sortBy = "createdAt",
    sortOrder = "desc",
  } = query;

  const conditions: SQL[] = [activeProductCondition];

  if (search) {
    conditions.push(ilike(products.name, `%${search}%`));
  }

  if (categoryId !== undefined) {
    conditions.push(eq(products.categoryId, categoryId));
  }

  if (brandId !== undefined) {
    conditions.push(eq(products.brandId, brandId));
  }

  if (minPrice !== undefined) {
    conditions.push(gte(products.price, String(minPrice)));
  }

  if (maxPrice !== undefined) {
    conditions.push(lte(products.price, String(maxPrice)));
  }

  if (isActive !== undefined) {
    conditions.push(eq(products.isActive, isActive));
  }

  const whereCondition = and(...conditions);

  const sortColumns = {
    createdAt: products.createdAt,
    updatedAt: products.updatedAt,
    name: products.name,
    price: products.price,
  };

  const sortColumn = sortColumns[sortBy];

  const orderBy = sortOrder === "asc" ? asc(sortColumn) : desc(sortColumn);

  const offset = (page - 1) * limit;

  const [data, totalResult] = await Promise.all([
    db
      .select()
      .from(products)
      .where(whereCondition)
      .orderBy(orderBy)
      .limit(limit)
      .offset(offset),

    db.select({ total: count() }).from(products).where(whereCondition),
  ]);

  const total = Number(totalResult[0]?.total ?? 0);

  return {
    data,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

// Find product by ID
export const findProductById = async (id: number) => {
  const [product] = await db
    .select()
    .from(products)
    .where(and(eq(products.id, id), activeProductCondition))
    .limit(1);

  return product ?? null;
};

// Find product by slug
export const findProductBySlug = async (slug: string) => {
  const [product] = await db
    .select()
    .from(products)
    .where(and(eq(products.slug, slug), activeProductCondition))
    .limit(1);

  return product ?? null;
};

// Find product by slug excluding current ID
export const findProductBySlugExceptId = async (slug: string, id: number) => {
  const [product] = await db
    .select()
    .from(products)
    .where(and(eq(products.slug, slug), activeProductCondition))
    .limit(1);

  return product && product.id !== id ? product : null;
};

// Find product by SKU
export const findProductBySku = async (sku: string) => {
  const [product] = await db
    .select()
    .from(products)
    .where(and(eq(products.sku, sku), activeProductCondition))
    .limit(1);

  return product ?? null;
};

// Update product
export const updateProduct = async (id: number, data: Partial<NewProduct>) => {
  const [product] = await db
    .update(products)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(and(eq(products.id, id), activeProductCondition))
    .returning();

  return product ?? null;
};

// Soft delete product
export const deleteProduct = async (id: number) => {
  const [product] = await db
    .update(products)
    .set({
      deletedAt: new Date(),
      isActive: false,
      updatedAt: new Date(),
    })
    .where(and(eq(products.id, id), activeProductCondition))
    .returning();

  return product ?? null;
};
