export const PRODUCT_DEFAULTS = {
  PAGE: 1,
  LIMIT: 10,
  MAX_LIMIT: 100,
} as const;

export const PRODUCT_SORT_FIELDS = [
  "createdAt",
  "updatedAt",
  "name",
  "price",
] as const;

export const PRODUCT_SORT_ORDERS = ["asc", "desc"] as const;

export const PRODUCT_MESSAGES = {
  CREATED: "Product created successfully",
  FETCHED: "Products fetched successfully",
  FOUND: "Product fetched successfully",
  UPDATED: "Product updated successfully",
  DELETED: "Product deleted successfully",
  NOT_FOUND: "Product not found",
  SLUG_EXISTS: "Product slug already exists",
  NAME_EXISTS: "Product name already exists",
  SKU_EXISTS: "Product SKU already exists",

} as const;
