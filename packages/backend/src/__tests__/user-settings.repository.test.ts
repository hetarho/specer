import { describe, it, expect, vi, beforeEach } from "vitest";
import type { UserSettingsRepository } from "../domain/user-settings";

// Mock drizzle db module
vi.mock("../infrastructure/db/client", () => {
  const mockReturning = vi.fn();
  const mockOnConflictDoUpdate = vi.fn(() => ({ returning: mockReturning }));
  const mockValues = vi.fn(() => ({
    onConflictDoUpdate: mockOnConflictDoUpdate,
  }));
  const mockInsert = vi.fn(() => ({ values: mockValues }));
  const mockLimit = vi.fn();
  const mockWhere = vi.fn(() => ({ limit: mockLimit }));
  const mockFrom = vi.fn(() => ({ where: mockWhere }));
  const mockSelect = vi.fn(() => ({ from: mockFrom }));

  return {
    db: {
      select: mockSelect,
      insert: mockInsert,
      _mocks: {
        select: mockSelect,
        from: mockFrom,
        where: mockWhere,
        limit: mockLimit,
        insert: mockInsert,
        values: mockValues,
        onConflictDoUpdate: mockOnConflictDoUpdate,
        returning: mockReturning,
      },
    },
  };
});

// Import after mock
const { UserSettingsRepositoryImpl } =
  await import("../infrastructure/repository/user-settings.repository");
const { db } = await import("../infrastructure/db/client");
const mocks = (db as unknown as { _mocks: Record<string, ReturnType<typeof vi.fn>> })._mocks;

describe("UserSettingsRepository contract", () => {
  let repo: UserSettingsRepository;

  beforeEach(() => {
    repo = new UserSettingsRepositoryImpl();
    vi.clearAllMocks();
  });

  describe("findByUserId", () => {
    it("should return settings when found", async () => {
      const mockSettings = {
        id: "uuid-1",
        userId: "user-1",
        theme: "dark",
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mocks.limit.mockResolvedValue([mockSettings]);

      const result = await repo.findByUserId("user-1");

      expect(result).toEqual(mockSettings);
      expect(mocks.select).toHaveBeenCalled();
    });

    it("should return null when not found", async () => {
      mocks.limit.mockResolvedValue([]);

      const result = await repo.findByUserId("nonexistent");

      expect(result).toBeNull();
    });
  });

  describe("upsert", () => {
    it("should insert new settings", async () => {
      const mockSettings = {
        id: "uuid-2",
        userId: "user-1",
        theme: "spring",
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mocks.returning.mockResolvedValue([mockSettings]);

      const result = await repo.upsert("user-1", "spring");

      expect(result).toEqual(mockSettings);
      expect(result.theme).toBe("spring");
      expect(mocks.insert).toHaveBeenCalled();
    });

    it("should update existing settings on conflict", async () => {
      const mockSettings = {
        id: "uuid-2",
        userId: "user-1",
        theme: "midnight",
        createdAt: new Date("2026-01-01"),
        updatedAt: new Date(),
      };
      mocks.returning.mockResolvedValue([mockSettings]);

      const result = await repo.upsert("user-1", "midnight");

      expect(result.theme).toBe("midnight");
      expect(mocks.onConflictDoUpdate).toHaveBeenCalled();
    });
  });
});
