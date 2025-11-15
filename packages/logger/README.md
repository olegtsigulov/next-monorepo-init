# @performo/logger

Structured logging for Performo application using Pino.

## Features

- **Structured Logging**: JSON-based logging for production
- **Pretty Printing**: Colorized output for development
- **Telemetry Context**: Automatic trace ID injection
- **Sensitive Data Redaction**: Automatically hides passwords and tokens
- **Type-Safe**: Full TypeScript support

## Usage

```typescript
import { createLogger } from "@performo/logger";

const logger = createLogger({
  level: "info",
  serviceName: "my-service",
  env: "development",
});

// Info logging
logger.info("User logged in", { userId: "123" });

// Warning logging
logger.warn("Rate limit approaching", { requests: 95, limit: 100 });

// Debug logging
logger.debug("Cache hit", { key: "user:123" });

// Error logging
logger.error("Failed to process payment", { 
  error: new Error("Payment declined"),
  userId: "123"
});
```

## Using Pre-configured Logger

In apps/web:

```typescript
import { logger } from "@/lib/logger";

logger.info("Application started");
```

## Telemetry

The logger automatically injects trace IDs from async context:

```typescript
import { setContext } from "@performo/logger/telemetry";

setContext({ traceId: "trace-123" }, () => {
  logger.info("Processing request"); // Will include traceId
});
```

## Log Levels

- `debug`: Detailed information for debugging
- `info`: General informational messages
- `warn`: Warning messages
- `error`: Error messages

## Redacted Fields

The following fields are automatically redacted from logs:
- `password`
- `token`
- `authorization`
- `headers.authorization`

