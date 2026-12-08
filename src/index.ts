import app from "./app";
import { appConfig } from "./config/app.config";

const port = 5000;

export default {
  port: appConfig.port,
  fetch: app.fetch,
};
