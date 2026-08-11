import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { handleDropoffEvent, getAnalyticsDashboardLogs } from "./routes/analytics";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // API routes
  app.get("/api/ping", (_req, res) => {
    res.json({ message: "Hello from Express server v2!" });
  });

  app.get("/api/demo", handleDemo);
  
  // Analytics / Drop-off AI routes
  app.post("/api/analytics/dropoff", handleDropoffEvent);
  app.get("/api/analytics/logs", getAnalyticsDashboardLogs);

  return app;
}
