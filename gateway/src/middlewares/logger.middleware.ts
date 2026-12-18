import morgan from "morgan";
import { ENV } from "../config/env.ts";

const loggerMiddleware = morgan(
  ENV.NODE_ENV === "production" ? "combined" : "dev",
);

export default loggerMiddleware;