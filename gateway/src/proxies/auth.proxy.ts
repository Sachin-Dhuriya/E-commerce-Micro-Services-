import { createProxyMiddleware } from "http-proxy-middleware";
import { ENV } from "../config/env.ts";
import type { Request, Response } from "express";
import AppError from "../utils/AppError.ts";

export const authProxy = createProxyMiddleware({
  target: ENV.AUTH_SERVICE_URL,
  changeOrigin: true,
  on: {
    error: (err, req, res) => {
      console.error("[Auth Proxy Error]:", err.message);

      const request = req as Request;
      const response = res as Response;

      if (response.headersSent) {
        response.end();
        return;
      }

      request.next?.(
        new AppError("Auth Service is currently unavailable", 502),
      );
    },
  },
});
