"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const hono_1 = require("hono");
const trpc_server_1 = require("@hono/trpc-server");
const cors_1 = require("hono/cors");
const app_router_1 = require("./trpc/app-router");
const create_context_1 = require("./trpc/create-context");
const app = new hono_1.Hono();
app.use("*", (0, cors_1.cors)());
app.use("/trpc/*", (0, trpc_server_1.trpcServer)({
    endpoint: "/api/trpc",
    router: app_router_1.appRouter,
    createContext: create_context_1.createContext,
}));
app.get("/", (c) => {
    return c.json({ status: "ok", message: "API is running" });
});
exports.default = app;
//# sourceMappingURL=index.js.map