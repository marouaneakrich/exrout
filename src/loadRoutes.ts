import fs from "fs";
import path from "path";
import { Express, RequestHandler, Router } from "express";
import { normalizeRouteName, cleanSlashes } from "./utils";

export default async function loadRoutes(
  app: Express,
  dir: string,
  baseRoute: string,
  middleware: RequestHandler[],
  log = false
) {
  for (const file of fs.readdirSync(dir)) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      await loadRoutes(
        app,
        fullPath,
        cleanSlashes(`${baseRoute}/${normalizeRouteName(file)}`),
        middleware,
        log
      );
      continue;
    }

    if (!file.match(/\.(js|ts)$/)) continue;

    const name = file.replace(/\.(js|ts)$/, "");
    const isIndex = name === "index";

    const routePath = cleanSlashes(
      isIndex
        ? baseRoute
        : `${baseRoute}/${normalizeRouteName(name)}`
    );

    let mod = await import(fullPath);
    let router = mod.default || mod;

    // Async router factory support
    if (typeof router === "function" && router.length === 0) {
      router = await router();
    }

    app.use(routePath, ...middleware, router);

    if (log) {
      console.log(`[auto-routes] ${routePath}`);
    }
  }
}
