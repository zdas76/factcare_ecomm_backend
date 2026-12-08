import { Hono } from "hono";
import userRoutes from "../modules/users/users.route";

const apiRoutes = new Hono();

const moduleRoutes = [
  // {
  //   path: "/auth",
  //   route: AuthRoutes,
  // },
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
  {
    path: "/user",
    route: userRoutes,
  },
];

moduleRoutes.forEach((route) => apiRoutes.route(route.path, route.route));

export default apiRoutes;
