import { config } from "@performo/config";
import { createLogger } from "@performo/logger";

/**
 * Global logger instance for the web application
 */
export const logger = createLogger({
  level: config.app.logLevel,
  serviceName: "performo-web",
  env: config.app.env,
});
