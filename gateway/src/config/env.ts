import dotenv from "dotenv";

dotenv.config();

const PORT = Number(process.env.PORT || 8000);
if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
  throw new Error("Invalid PORT configuration");
}

const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL;
if (!AUTH_SERVICE_URL) {
  throw new Error("AUTH_SERVICE_URL is required");
}

export const ENV = {
  PORT,
  NODE_ENV: process.env.NODE_ENV || "development",
  AUTH_SERVICE_URL,
};
