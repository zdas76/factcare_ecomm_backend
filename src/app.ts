import { Hono } from "hono";
import { cors } from "hono/cors";
import { secureHeaders } from "hono/secure-headers";
import { appConfig } from "./config/app.config";
import { corsConfig } from "./config/cors.config";
import { notFound, onError } from "stoker/middlewares";
import apiRoutes from "./app/routes";
import { Scalar } from "@scalar/hono-api-reference";
import { logger } from "hono/logger";
import { globalErrorHandler } from "./app/middlewares/globalErrorHandelers";
import { serveStatic } from "@hono/bun";

const app = new Hono({ strict: false });

app.use(logger());
app.use("*",
  secureHeaders({
    crossOriginResourcePolicy: "cross-origin",
  })
);

app.use("/api/*", cors(corsConfig));


// Static uploads for serve the image from front end
app.use(
  "/uploads/*",
  serveStatic({
    root: "./",
  }),
);

// app.use("/api/*", cors(corsConfig));


app.get("/", (c) => {
  return c.json({
    success: true,
    message: `${appConfig.name} is running`,
  });
});

app.route(appConfig.apiPrefix, apiRoutes);

app.get(
  "/doc",
  Scalar({
    url: "/doc",
    theme: "purple",
    title: "FastCare E-commerce API",
    layout: "classic",
    defaultHttpClient: "node/fetch",
  }),
);

app.onError(globalErrorHandler);

app.notFound(notFound);

export default app;
