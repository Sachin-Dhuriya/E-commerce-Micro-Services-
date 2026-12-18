import express, { Request, Response } from "express";
import { ENV } from "./config/env.ts";

const app = express();
app.use(express.json());

//Health Check API
app.get("/health", (req: Request, res: Response) => {
  return res.status(200).json({
    success: true,
    message: "Auth Service is Healthy and running",
    service: "auth-service",
    environment: ENV.NODE_ENV,
    uptime: process.uptime(),
    timeStamp: new Date().toISOString(),
  });
});

export default app;
