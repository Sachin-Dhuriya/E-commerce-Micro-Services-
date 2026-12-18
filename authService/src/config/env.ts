import dotenv from "dotenv";
dotenv.config();

const PORT = Number(process.env.PORT) || 8001;

if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
  throw new Error("Invalid Port Configuration");
}

export const ENV = {
  PORT,
  NODE_ENV: process.env.NODE_ENV || "development",
};
