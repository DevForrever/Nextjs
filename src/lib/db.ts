import 'server-only'
import * as schema from '@/db/schema'
import postgres from 'postgres'
import { drizzle } from 'drizzle-orm/postgres-js'

const globalForDb = globalThis as unknown as {
    client: postgres.Sql | undefined
}

export function getDb() {
    const connectionString = process.env.DATABASE_URL

    if (!connectionString) throw new Error('DATABASE_URL is missing')

    const client = globalForDb.client ??= postgres(connectionString, {
        max: process.env.NODE_ENV === 'production' ? 1 : 10,
        idle_timeout: 30,
        connect_timeout: 5
    })

    return drizzle(client, { schema })
}