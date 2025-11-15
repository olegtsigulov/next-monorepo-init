import '@performo/config/env';
import { config } from '@performo/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
    out: './src/migrations',
    schema: './src/schema/index.ts',
    dialect: 'postgresql',
    dbCredentials: {
        host: config.db.host!,
        port: config.db.port!,
        database: config.db.name!,
        user: config.db.user!,
        password: config.db.password!,
        ssl: false,
    },
});
