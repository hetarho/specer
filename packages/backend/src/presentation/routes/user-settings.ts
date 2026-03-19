import { Router } from "express";
import { authMiddleware, type AuthRequest } from "../middlewares/auth.middleware";
import { UserSettingsRepositoryImpl } from "../../infrastructure/repository/user-settings.repository";
import { GetSettingsUseCase } from "../../application/user-settings/get-settings.usecase";
import { UpdateThemeUseCase } from "../../application/user-settings/update-theme.usecase";
import type { Response } from "express";

const router = Router();
const repo = new UserSettingsRepositoryImpl();
const getSettings = new GetSettingsUseCase(repo);
const updateTheme = new UpdateThemeUseCase(repo);

function toResponse(settings: {
  id: string;
  userId: string;
  theme: string;
  createdAt: Date;
  updatedAt: Date;
}) {
  return {
    id: settings.id,
    userId: settings.userId,
    theme: settings.theme,
    createdAt: settings.createdAt.toISOString(),
    updatedAt: settings.updatedAt.toISOString(),
  };
}

router.get("/", authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const settings = await getSettings.execute(req.userId!);
    res.json(toResponse(settings));
  } catch (err) {
    console.error("[GET /user-settings] Error:", err);
    res.status(500).json({ error: "서버 오류가 발생했습니다" });
  }
});

router.patch("/theme", authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { theme } = req.body;
    const settings = await updateTheme.execute(req.userId!, theme);
    res.json(toResponse(settings));
  } catch (err) {
    if (err instanceof Error && err.message === "유효하지 않은 테마입니다") {
      res.status(400).json({ error: err.message });
      return;
    }
    console.error("[PATCH /user-settings/theme] Error:", err);
    res.status(500).json({ error: "서버 오류가 발생했습니다" });
  }
});

export default router;
