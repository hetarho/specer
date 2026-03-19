import { updateThemeRequestSchema } from "shared";
import type { UserSettings, UserSettingsRepository } from "../../domain/user-settings";

export class UpdateThemeUseCase {
  constructor(private readonly repo: UserSettingsRepository) {}

  async execute(userId: string, theme: string): Promise<UserSettings> {
    const parsed = updateThemeRequestSchema.safeParse({ theme });
    if (!parsed.success) {
      throw new Error("유효하지 않은 테마입니다");
    }

    return this.repo.upsert(userId, parsed.data.theme);
  }
}
