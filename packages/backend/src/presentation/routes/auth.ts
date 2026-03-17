import { Router } from "express";
import type { Request, Response } from "express";
import { loginRequestSchema } from "shared";
import { LoginUseCase } from "../../application/auth/login.usecase";
import { GetMeUseCase } from "../../application/auth/me.usecase";
import { UserRepositoryImpl } from "../../infrastructure/repository/user.repository";
import { authMiddleware, type AuthRequest } from "../middlewares/auth.middleware";

const router = Router();
const userRepository = new UserRepositoryImpl();
const loginUseCase = new LoginUseCase(userRepository);
const getMeUseCase = new GetMeUseCase(userRepository);

router.post("/login", async (req: Request, res: Response) => {
  try {
    const parsed = loginRequestSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.issues[0].message });
      return;
    }

    const result = await loginUseCase.execute(parsed.data);
    res.json(result);
  } catch (e) {
    const message = e instanceof Error ? e.message : "로그인에 실패했습니다.";
    res.status(401).json({ error: message });
  }
});

router.get("/me", authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const user = await getMeUseCase.execute(req.userId!);
    res.json(user);
  } catch (e) {
    const message = e instanceof Error ? e.message : "사용자 조회에 실패했습니다.";
    res.status(404).json({ error: message });
  }
});

export default router;
