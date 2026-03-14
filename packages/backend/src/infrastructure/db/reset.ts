import { sql } from "./client";

async function reset() {
  console.log("Resetting database...");
  await sql`DROP SCHEMA IF EXISTS public CASCADE`;
  await sql`CREATE SCHEMA public`;
  await sql`DROP SCHEMA IF EXISTS drizzle CASCADE`;
  console.log("Database reset complete.");
  await sql.end();
}

reset().catch((e) => {
  console.error("Reset failed:", e);
  process.exit(1);
});
