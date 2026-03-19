import type { UserSettings, UserSettingsRepository } from "../../domain/user-settings";

export class GetSettingsUseCase {
  constructor(private readonly repo: UserSettingsRepository) {}

  async execute(userId: string): Promise<UserSettings> {
    const existing = await this.repo.findByUserId(userId);
    if (existing) return existing;

    return this.repo.upsert(userId, "system");
  }
}
