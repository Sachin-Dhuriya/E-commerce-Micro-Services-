import app from "./app.ts";
import { ENV } from "./config/env.ts";

const startServer = (): void => {
  app.listen(ENV.PORT, () => {
    console.log("=================================");
    console.log("Auth Service started successfully");
    console.log(`Port: ${ENV.PORT}`);
    console.log(`Environment: ${ENV.NODE_ENV}`);
    console.log(`URL: http://localhost:${ENV.PORT}`);
    console.log("=================================");
  });
};

startServer();