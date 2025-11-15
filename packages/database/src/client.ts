import { drizzle, NodePgQueryResultHKT } from 'drizzle-orm/node-postgres';
import { PgDatabase, PgTransaction } from 'drizzle-orm/pg-core';
import { ExtractTablesWithRelations } from 'drizzle-orm';
import { config } from '@performo/config';
import * as schema from './schema/index';

const { user, password, host, port, name } = config.db;

const db = drizzle(`postgresql://${user}:${password}@${host}:${port}/${name}`, {
    schema,
});

export type Database = PgDatabase<NodePgQueryResultHKT, typeof schema>;

export type DbTransaction = PgTransaction<
    NodePgQueryResultHKT,
    typeof schema,
    ExtractTablesWithRelations<typeof schema>
>;

export default db;
