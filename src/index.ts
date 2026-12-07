import app from "./app";
import { appConfig } from "./config/app.config";

export default {
  port: appConfig.port,
  fetch: app.fetch,
};
