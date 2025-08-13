import "dotenv/config";
import { Hono } from "hono";
import { serve } from "@hono/node-server";
import { cors } from "hono/cors";
import { auth } from "./lib/auth.js";
import { environmentConfig } from "./lib/config.js";

type Variables = {
  user?: any;
  session?: any;
};

// Create Hono app
const app = new Hono<{ Variables: Variables }>();

// Configure CORS
app.use("/*", cors({
  origin: ["*"],
  credentials: true,
}));

// Global error handler
app.onError((err, c) => {
  console.error("Server error:", err);
  return c.json({ 
    error: "Internal server error",
    message: process.env.NODE_ENV === "development" ? err.message : "Something went wrong"
  }, 500);
});

// Health check
app.get("/health", (c) => {
  return c.json({ status: "ok" });
});

app.on(["POST", "GET"], "/api/auth/*", (c) => auth.handler(c.req.raw));

const port = Number(environmentConfig.PORT);

serve({
  fetch: app.fetch,
  port,
});

console.log(`API server running on http://localhost:${port}`);