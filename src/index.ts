import { Express, RequestHandler } from "express";
import loadRoutes from "./loadRoutes";

export interface Options {
  prefix?: string;
  middleware?: RequestHandler[];
  log?: boolean;
  watch?: boolean;
}

export default function autoRoutes(
  app: Express,
  routesDir: string,
  options: Options = {}
) {
  const {
    prefix = "",
    middleware = [],
    log = false,
    watch = false
  } = options;

  loadRoutes(app, routesDir, prefix, middleware, log);

  if (watch) {
    const chokidar = require("chokidar");
    const watcher = chokidar.watch(routesDir);

    watcher.on("all", async () => {
      console.clear();
      console.log("[auto-routes] Reloading routes...");
      loadRoutes(app, routesDir, prefix, middleware, log);
    });
  }
}
