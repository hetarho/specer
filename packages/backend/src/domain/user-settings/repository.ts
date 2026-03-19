import type { UserSettings } from "./entity";

export interface UserSettingsRepository {
  findByUserId(userId: string): Promise<UserSettings | null>;
  upsert(userId: string, theme: string): Promise<UserSettings>;
}
