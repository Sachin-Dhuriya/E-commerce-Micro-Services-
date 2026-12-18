import express, { Request, Response } from "express";
import { ENV } from "./config/env.ts";
import { authProxy } from "./proxies/auth.proxy.ts";
import errorMiddleware from "./middlewares/error.middleware.ts";
import notFoundMiddleware from "./middlewares/notFound.middleware.ts";
import loggerMiddleware from "./middlewares/logger.middleware.ts";
import helmetMiddleware from "./middlewares/helmet.middleware.ts";
import corsMiddleware from "./middlewares/cors.middleware.ts";

const app = express();
app.use(loggerMiddleware);
app.use(helmetMiddleware);
app.use(corsMiddleware);

// Health Check API
app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "API Gateway is healthy and running",
    service: "api-gateway",
    environment: ENV.NODE_ENV,
    uptime: process.uptime(),
    timeStamp: new Date().toISOString(),
  });
});

//Auth Service Proxy
app.use("/api/auth", authProxy);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
