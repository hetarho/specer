import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { UserRepository, UserPublic } from "../../domain/user";

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-in-production";
const JWT_EXPIRES_IN = "7d";

interface LoginRequest {
  loginId: string;
  password: string;
}

interface LoginResponse {
  token: string;
  user: UserPublic;
}

export class LoginUseCase {
  constructor(private userRepository: UserRepository) {}

  async execute(request: LoginRequest): Promise<LoginResponse> {
    const user = await this.userRepository.findByLoginId(request.loginId);
    if (!user) {
      throw new Error("아이디 또는 비밀번호가 일치하지 않습니다.");
    }

    const isPasswordValid = await bcrypt.compare(
      request.password,
      user.password
    );
    if (!isPasswordValid) {
      throw new Error("아이디 또는 비밀번호가 일치하지 않습니다.");
    }

    const token = jwt.sign({ sub: user.id, loginId: user.loginId }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN,
    });

    const { password: _, ...userPublic } = user;

    return { token, user: userPublic };
  }
}
