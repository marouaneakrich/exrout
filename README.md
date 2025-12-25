# EXROUT

Automatically load and register Express routes based on your folder structure.  
Stop manually importing every route file.

## ✨ Features

- 📂 Auto-load routes from folders & subfolders
- 📄 `index.js / index.ts` maps to the folder root
- 🔁 Supports JavaScript **and** TypeScript
- 🔌 Works with **CommonJS** and **ES Modules**
- 🧩 Global middleware support
- 🧭 Optional route prefix (e.g. `/api`)
- 🧠 File-based route params (`[id].ts` → `:id`)
- ⚡ Async / dynamic route modules
- 🔥 Optional route logging
- ♻️ Hot reload in development

---

## 📦 Installation

```bash
npm install exrout
```

# 🚀 Basic Usage
ES Modules
```js
import express from "express";
import autoRoutes from "express-auto-routes";

const app = express();

autoRoutes(app, "./routes", { prefix: "/api" });

app.listen(3000);
```
CommonJS
```js
const express = require("express");
const autoRoutes = require("express-auto-routes");

const app = express();

autoRoutes(app, "./routes");

app.listen(3000);
```
# 📁 Folder Structure → Routes
```bash
routes/
 ├── users.ts            → /users
 ├── posts.ts            → /posts
 └── auth/
      ├── index.ts       → /auth
      ├── login.ts       → /auth/login
      └── [id].ts        → /auth/:id
```
# 🧩 Writing a Route
```ts
import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  res.json({ message: "Hello users" });
});

export default router;
```
# ⚙️ Options
```ts
autoRoutes(app, "./routes", {
  prefix: "/api",
  middleware: [logger],
  log: true,
  watch: true
});
```
## Available Options
| Option       | Type         | Description                             |
| ------------ | ------------ | --------------------------------------- |
| `prefix`     | `string`     | Prefix all routes (e.g. `/api`)         |
| `middleware` | `Function[]` | Global middleware applied to all routes |
| `log`        | `boolean`    | Log loaded routes to the console        |
| `watch`      | `boolean`    | Hot reload routes in development        |


# 🧠 File-based Route Params
```bash
routes/
 └── users/
      └── [id].ts → /users/:id
ts
Copy code
router.get("/", (req, res) => {
  res.json({ id: req.params.id });
});
```
# ⚡ Async Route Modules
```ts
import { Router } from "express";

export default async function createRouter() {
  const router = Router();

  router.get("/", async (req, res) => {
    res.json({ status: "ok" });
  });

  return router;
}
```
# 🔥 Hot Reload (Dev Only)
```ts
autoRoutes(app, "./routes", { watch: true });
```
Routes automatically reload when files change.


