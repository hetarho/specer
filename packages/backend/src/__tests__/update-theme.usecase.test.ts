import { describe, it, expect, vi, beforeEach } from "vitest";
import { UpdateThemeUseCase } from "../application/user-settings/update-theme.usecase";
import type { UserSettings, UserSettingsRepository } from "../domain/user-settings";

function createMockRepo(): UserSettingsRepository {
  return {
    findByUserId: vi.fn(),
    upsert: vi.fn(),
  };
}

describe("UpdateThemeUseCase", () => {
  let useCase: UpdateThemeUseCase;
  let mockRepo: ReturnType<typeof createMockRepo>;

  beforeEach(() => {
    mockRepo = createMockRepo();
    useCase = new UpdateThemeUseCase(mockRepo);
  });

  it("should upsert with valid theme slug", async () => {
    const updated: UserSettings = {
      id: "uuid-1",
      userId: "user-1",
      theme: "afternoon",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    vi.mocked(mockRepo.upsert).mockResolvedValue(updated);

    const result = await useCase.execute("user-1", "afternoon");

    expect(result.theme).toBe("afternoon");
    expect(mockRepo.upsert).toHaveBeenCalledWith("user-1", "afternoon");
  });

  it("should accept all valid theme slugs", async () => {
    const validThemes = ["light", "dark", "spring", "afternoon", "midnight", "system"];

    for (const theme of validThemes) {
      vi.mocked(mockRepo.upsert).mockResolvedValue({
        id: "uuid-1",
        userId: "user-1",
        theme,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      const result = await useCase.execute("user-1", theme);
      expect(result.theme).toBe(theme);
    }
  });

  it("should throw error for invalid theme slug", async () => {
    await expect(useCase.execute("user-1", "invalid-theme")).rejects.toThrow(
      "유효하지 않은 테마입니다",
    );
    expect(mockRepo.upsert).not.toHaveBeenCalled();
  });

  it("should throw error for empty theme", async () => {
    await expect(useCase.execute("user-1", "")).rejects.toThrow("유효하지 않은 테마입니다");
    expect(mockRepo.upsert).not.toHaveBeenCalled();
  });

  it("should call repository upsert with parsed theme", async () => {
    vi.mocked(mockRepo.upsert).mockResolvedValue({
      id: "uuid-1",
      userId: "user-1",
      theme: "spring",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await useCase.execute("user-1", "spring");

    expect(mockRepo.upsert).toHaveBeenCalledWith("user-1", "spring");
  });
});
