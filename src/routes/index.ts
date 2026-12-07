import { Hono } from "hono";

const apiRoutes = new Hono();

apiRoutes.get("/", (c) =>
  c.json({
    success: true,
    message: "FastCare API v1 is running",
  }),
);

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
