# @performo/config

Centralized configuration management for Performo application.

## Features

- **Environment Variables**: Manages all environment variables through a single config object
- **Type-Safe**: Full TypeScript support with typed config
- **Build-Time Placeholders**: Provides placeholder values during Next.js build phase
- **Zero Configuration**: Automatically loads `.env` files from workspace root

## Usage

```typescript
import { config } from "@performo/config";

// Database configuration
console.log(config.db.url); // DATABASE_URL

// Redis configuration
console.log(config.redis.url); // REDIS_URL

// Auth configuration
console.log(config.auth.secret); // BETTER_AUTH_SECRET

// App configuration
console.log(config.app.env); // NODE_ENV
console.log(config.app.logLevel); // LOG_LEVEL
console.log(config.app.baseUrl); // NEXT_PUBLIC_API_URL
```

## Configuration Structure

```typescript
{
  app: {
    env: "development" | "production" | "staging" | "testing",
    logLevel: "debug" | "info" | "warn" | "error",
    baseUrl: string
  },
  db: {
    url: string,
    host: string,
    port: number,
    name: string,
    user: string,
    password: string
  },
  redis: {
    url: string,
    host: string,
    port: number,
    password?: string
  },
  auth: {
    secret: string
  }
}
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://build:build@localhost:5432/build` (build time) |
| `REDIS_URL` | Redis connection string | `redis://localhost:6379` |
| `BETTER_AUTH_SECRET` | Secret for Better Auth | `build-time-secret-placeholder-min-32-chars-long` (build time) |
| `NEXT_PUBLIC_API_URL` | Public API URL | `http://localhost:3000` |
| `NODE_ENV` | Environment | `development` |
| `LOG_LEVEL` | Logging level | `info` |

