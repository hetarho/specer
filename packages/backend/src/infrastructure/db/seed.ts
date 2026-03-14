import { db, sql } from "./client";
import { users } from "./schema";
import bcrypt from "bcrypt";

async function seed() {
  console.log("Seeding database...");

  const password = await bcrypt.hash("password123", 10);

  await db.insert(users).values([
    { loginId: "admin", password, nickname: "관리자" },
    { loginId: "user1", password, nickname: "사용자1" },
    { loginId: "user2", password, nickname: "사용자2" },
  ]);

  console.log("Seeding complete.");
  await sql.end();
}

seed().catch((e) => {
  console.error("Seed failed:", e);
  process.exit(1);
});
