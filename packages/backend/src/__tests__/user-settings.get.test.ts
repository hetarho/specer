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

describe("GET /user-settings", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should return settings for authenticated user", async () => {
    const mockSettings = {
      id: "uuid-1",
      userId: "user-1",
      theme: "dark",
      createdAt: new Date("2026-03-19T00:00:00Z"),
      updatedAt: new Date("2026-03-19T00:00:00Z"),
    };
    mockFindByUserId.mockResolvedValue(mockSettings);

    const res = await request(app)
      .get("/user-settings")
      .set("Authorization", `Bearer ${createToken("user-1")}`)
      .expect(200);

    expect(res.body).toEqual({
      id: "uuid-1",
      userId: "user-1",
      theme: "dark",
      createdAt: "2026-03-19T00:00:00.000Z",
      updatedAt: "2026-03-19T00:00:00.000Z",
    });
  });

  it("should auto-create default settings when none exist", async () => {
    const defaultSettings = {
      id: "uuid-2",
      userId: "user-1",
      theme: "system",
      createdAt: new Date("2026-03-19T00:00:00Z"),
      updatedAt: new Date("2026-03-19T00:00:00Z"),
    };
    mockFindByUserId.mockResolvedValue(null);
    mockUpsert.mockResolvedValue(defaultSettings);

    const res = await request(app)
      .get("/user-settings")
      .set("Authorization", `Bearer ${createToken("user-1")}`)
      .expect(200);

    expect(res.body.theme).toBe("system");
    expect(mockUpsert).toHaveBeenCalledWith("user-1", "system");
  });

  it("should return 401 when not authenticated", async () => {
    const res = await request(app).get("/user-settings").expect(401);

    expect(res.body).toHaveProperty("error");
  });

  it("should return 401 with invalid token", async () => {
    const res = await request(app)
      .get("/user-settings")
      .set("Authorization", "Bearer invalid-token")
      .expect(401);

    expect(res.body).toHaveProperty("error");
  });
});
