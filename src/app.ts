import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { secureHeaders } from "hono/secure-headers";

import { appConfig } from "./config/app.config";
import { corsConfig } from "./config/cors.config";

import apiRoutes from "./routes";

const app = new Hono();

app.use("*", logger());
app.use("*", secureHeaders());

app.use("/api/*", cors(corsConfig));

app.get("/", (c) => {
  return c.json({
    success: true,
    message: `${appConfig.name} is running`,
  });
});

app.route(appConfig.apiPrefix, apiRoutes);

export default app;
