import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import jwt from "jsonwebtoken";

const mockFindByUserId = vi.fn();
const mockUpsert = vi.fn();

// Mock the repository implementation used by the route
vi.mock("../infrastructure/repository/user-settings.repository", () => {
  return {
    UserSettingsRepositoryImpl: class {
      findByUserId = mockFindByUserId;
      upsert = mockUpsert;
    },
  };
});
const { default: app } = await import("../app");

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-in-production";

function createToken(userId: string): string {
  return jwt.sign({ sub: userId }, JWT_SECRET);
}

describe("PATCH /user-settings/theme", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should update theme with valid slug", async () => {
    const updated = {
      id: "uuid-1",
      userId: "user-1",
      theme: "afternoon",
      createdAt: new Date("2026-03-19T00:00:00Z"),
      updatedAt: new Date("2026-03-19T12:00:00Z"),
    };
    mockUpsert.mockResolvedValue(updated);

    const res = await request(app)
      .patch("/user-settings/theme")
      .set("Authorization", `Bearer ${createToken("user-1")}`)
      .send({ theme: "afternoon" })
      .expect(200);

    expect(res.body.theme).toBe("afternoon");
    expect(mockUpsert).toHaveBeenCalledWith("user-1", "afternoon");
  });

  it("should accept all valid theme slugs", async () => {
    const validThemes = ["light", "dark", "spring", "afternoon", "midnight", "system"];

    for (const theme of validThemes) {
      mockUpsert.mockResolvedValue({
        id: "uuid-1",
        userId: "user-1",
        theme,
        createdAt: new Date("2026-03-19T00:00:00Z"),
        updatedAt: new Date(),
      });

      const res = await request(app)
        .patch("/user-settings/theme")
        .set("Authorization", `Bearer ${createToken("user-1")}`)
        .send({ theme })
        .expect(200);

      expect(res.body.theme).toBe(theme);
    }
  });

  it("should return 400 for invalid theme slug", async () => {
    const res = await request(app)
      .patch("/user-settings/theme")
      .set("Authorization", `Bearer ${createToken("user-1")}`)
      .send({ theme: "invalid-theme" })
      .expect(400);

    expect(res.body.error).toBe("유효하지 않은 테마입니다");
  });

  it("should return 401 when not authenticated", async () => {
    const res = await request(app)
      .patch("/user-settings/theme")
      .send({ theme: "dark" })
      .expect(401);

    expect(res.body).toHaveProperty("error");
  });
});
