import helmet from "helmet";

const helmetMiddleware = helmet({
  strictTransportSecurity:
    process.env.NODE_ENV === "production"
      ? undefined
      : false,
});

export default helmetMiddleware;