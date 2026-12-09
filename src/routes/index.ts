import { Hono } from "hono";

import { addressRoutes } from "../modules/address/address.route";
import { UserRoute } from "../modules/users/users.route";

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
  // {
  //   path: "/category",
  //   route: CategoryRouter,
  // },
  // {
  //   path: "/sub-category",
  //   route: SubCategoryRouter,
  // },
  // {
  //   path: "/user",
  //   route: UserRoute,
  // },
  // {
  //   path: "/unit",
  //   route: UnitRoute,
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

moduleRoutes.forEach((route) => apiRoutes.route(route.path, route.route));

export default apiRoutes;
