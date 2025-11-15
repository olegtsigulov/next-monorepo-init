import '@performo/config/env';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { config } from '@performo/config';
import { Pool } from 'pg';

/**
 * Run database migrations
 * This script connects to the database and applies all pending migrations
 */
async function runMigrations() {
    const { user, password, host, port, name } = config.db;
    
    console.log('🔄 Starting database migration...');
    console.log(`📍 Connecting to: ${host}:${port}/${name}`);
    
    const pool = new Pool({
        host,
        port,
        database: name,
        user,
        password,
        max: 1, // Only need one connection for migrations
    });

    try {
        // Test connection
        await pool.query('SELECT 1');
        console.log('✅ Database connection established');

        const db = drizzle(pool);
        
        // Run migrations from the migrations folder
        await migrate(db, { migrationsFolder: './src/migrations' });
        
        console.log('✅ Migrations completed successfully');
        process.exit(0);
    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    } finally {
        await pool.end();
    }
}

// Wait for database to be ready with retry logic
async function waitForDatabase(maxRetries = 5, retryDelay = 2000) {
    const { user, password, host, port, name } = config.db;
    
    const pool = new Pool({
        host,
        port,
        database: name,
        user,
        password,
        max: 1,
        connectionTimeoutMillis: 5000,
    });

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            await pool.query('SELECT 1');
            console.log('✅ Database is ready');
            await pool.end();
            return true;
        } catch (error) {
            console.log(`⏳ Waiting for database... (attempt ${attempt}/${maxRetries})`);
            if (attempt === maxRetries) {
                console.error('❌ Database not available after maximum retries');
                await pool.end();
                throw error;
            }
            await new Promise(resolve => setTimeout(resolve, retryDelay));
        }
    }
}

// Main execution
(async () => {
    try {
        await waitForDatabase();
        await runMigrations();
    } catch (error) {
        console.error('❌ Fatal error:', error);
        process.exit(1);
    }
})();

