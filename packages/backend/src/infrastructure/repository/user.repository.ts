import { eq } from "drizzle-orm";
import { db } from "../db/client";
import { users } from "../db/schema";
import type { User, UserRepository } from "../../domain/user";

export class UserRepositoryImpl implements UserRepository {
  async findByLoginId(loginId: string): Promise<User | null> {
    const result = await db
      .select()
      .from(users)
      .where(eq(users.loginId, loginId))
      .limit(1);

    return result[0] ?? null;
  }

  async findById(id: string): Promise<User | null> {
    const result = await db
      .select()
      .from(users)
      .where(eq(users.id, id))
      .limit(1);

    return result[0] ?? null;
  }

  async create(
    user: Omit<User, "id" | "createdAt" | "updatedAt">
  ): Promise<User> {
    const result = await db.insert(users).values(user).returning();
    return result[0];
  }
}
