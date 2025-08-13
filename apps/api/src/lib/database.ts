import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { environmentConfig } from "./config.js";
import * as schema from "./schema.js";

const sql = postgres(environmentConfig.DATABASE_URL);
export const database = drizzle(sql, { schema });