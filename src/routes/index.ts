import { Hono } from "hono";
import userRoutes from "../modules/users/users.route";
import { addressRoutes } from "../modules/address/address.route";

const apiRoutes = new Hono();

const moduleRoutes = [
  // {
  //   path: "/auth",
  //   route: AuthRoutes,
  // },
  {
    path: "/user",
    route: userRoutes,
  },
  {
    path: "/address", 
    route: addressRoutes,
  }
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
