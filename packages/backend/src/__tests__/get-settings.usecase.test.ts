import { describe, it, expect, vi, beforeEach } from "vitest";
import { GetSettingsUseCase } from "../application/user-settings/get-settings.usecase";
import type { UserSettings, UserSettingsRepository } from "../domain/user-settings";

function createMockRepo(): UserSettingsRepository {
  return {
    findByUserId: vi.fn(),
    upsert: vi.fn(),
  };
}

describe("GetSettingsUseCase", () => {
  let useCase: GetSettingsUseCase;
  let mockRepo: ReturnType<typeof createMockRepo>;

  beforeEach(() => {
    mockRepo = createMockRepo();
    useCase = new GetSettingsUseCase(mockRepo);
  });

  it("should return existing settings when found", async () => {
    const existing: UserSettings = {
      id: "uuid-1",
      userId: "user-1",
      theme: "dark",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    vi.mocked(mockRepo.findByUserId).mockResolvedValue(existing);

    const result = await useCase.execute("user-1");

    expect(result).toEqual(existing);
    expect(mockRepo.findByUserId).toHaveBeenCalledWith("user-1");
    expect(mockRepo.upsert).not.toHaveBeenCalled();
  });

  it("should create default settings (theme: system) when not found", async () => {
    const defaultSettings: UserSettings = {
      id: "uuid-2",
      userId: "user-1",
      theme: "system",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    vi.mocked(mockRepo.findByUserId).mockResolvedValue(null);
    vi.mocked(mockRepo.upsert).mockResolvedValue(defaultSettings);

    const result = await useCase.execute("user-1");

    expect(result.theme).toBe("system");
    expect(mockRepo.findByUserId).toHaveBeenCalledWith("user-1");
    expect(mockRepo.upsert).toHaveBeenCalledWith("user-1", "system");
  });

  it("should call repository with correct userId", async () => {
    vi.mocked(mockRepo.findByUserId).mockResolvedValue(null);
    vi.mocked(mockRepo.upsert).mockResolvedValue({
      id: "uuid-3",
      userId: "specific-user",
      theme: "system",
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    await useCase.execute("specific-user");

    expect(mockRepo.findByUserId).toHaveBeenCalledWith("specific-user");
  });
});
