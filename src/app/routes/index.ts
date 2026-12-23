import { Hono } from "hono";

import { addressRoutes } from "../modules/address/address.route";
import { UserRoute } from "../modules/users/users.route";
import { categoryRoute } from "../modules/category/category.route";
import { subCategoryRoute } from "../modules/subCategor/subCategor.route";
import { unitRoute } from "../modules/unit/unit.route";
import { productImageRoute } from "../modules/product_image/product_image.route";
import productRoutes from "../modules/product/product.route";
import { heroRoute } from "../modules/hero/hero.route";

const apiRoutes = new Hono();

const moduleRoutes = [
  // {
  //   path: "/auth",
  //   route: AuthRoutes,
  // },
  {
    path: "/user",
    route: UserRoute,
  },
  {
    path: "/address",
    route: addressRoutes,
  },
  {
    path: "/category",
    route: categoryRoute,
  },
  {
    path: "/sub-category",
    route: subCategoryRoute,
  },
  {
    path: "/unit",
    route: unitRoute,
  },
  {
    path: "/product",
    route: productRoutes,
  },
  {
    path: "/product-image",
    route: productImageRoute,
  },
  {
    path: "/hero",
    route: heroRoute,
  },
  // {
  //   path: "/user",
  //   route: UserRoute,
  // },
  // {
  //   path: "/product",
  //   route: ProductRoute,
  // },
  // {
  //   path: "/inventory",
  //   route: InventoryRoute,
  // },
];

moduleRoutes.forEach((route: { path: string; route: any }) => apiRoutes.route(route.path, route.route));

export default apiRoutes;
