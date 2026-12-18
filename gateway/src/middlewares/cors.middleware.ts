import cors from "cors";
import type { CorsOptions } from "cors";

import AppError from "../utils/AppError.ts";

const allowedOrigins = (
  process.env.ALLOWED_ORIGINS || ""
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    // Allow requests without an Origin header
    // Example: Postman, cURL, internal services
    if (!origin) {
      return callback(null, true);
    }

    // Check whether the origin is allowed
    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    // Reject unauthorized origins
    return callback(
      new AppError("Origin not allowed by CORS", 403)
    );
  },

  methods: [
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
    "OPTIONS",
  ],

  allowedHeaders: [
    "Content-Type",
    "Authorization",
  ],

  credentials: true,

  optionsSuccessStatus: 204,

  maxAge: 600,
};

const corsMiddleware = cors(corsOptions);

export default corsMiddleware;