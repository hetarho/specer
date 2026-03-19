import { eq } from "drizzle-orm";
import { db } from "../db/client";
import { userSettings } from "../db/schema";
import type { UserSettings, UserSettingsRepository } from "../../domain/user-settings";

export class UserSettingsRepositoryImpl implements UserSettingsRepository {
  async findByUserId(userId: string): Promise<UserSettings | null> {
    const result = await db
      .select()
      .from(userSettings)
      .where(eq(userSettings.userId, userId))
      .limit(1);

    return result[0] ?? null;
  }

  async upsert(userId: string, theme: string): Promise<UserSettings> {
    const result = await db
      .insert(userSettings)
      .values({ userId, theme, updatedAt: new Date() })
      .onConflictDoUpdate({
        target: userSettings.userId,
        set: { theme, updatedAt: new Date() },
      })
      .returning();

    return result[0];
  }
}
