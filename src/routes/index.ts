import { Hono } from "hono";
import userRoutes from "../modules/users/users.route";

const apiRoutes = new Hono();

apiRoutes.get("/", (c) =>
  c.json({
    success: true,
    message: "FastCare API v1 is running s",
  }),
);
apiRoutes.route("/users", userRoutes);

apiRoutes.all("*", (c) =>
  c.json(
    {
      success: false,
      message: "API route not found",
    },
    404,
  ),
);

export default apiRoutes;
