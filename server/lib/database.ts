import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from '@shared/schema';

const connectionString = process.env.DATABASE_URL!;

// Create the connection
const client = postgres(connectionString, { 
  max: 10,
  ssl: process.env.NODE_ENV === 'production' ? 'require' : false
});

// Create the database instance
export const db = drizzle(client, { schema });