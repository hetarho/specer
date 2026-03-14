import type { UserRepository, UserPublic } from "../../domain/user";

export class GetMeUseCase {
  constructor(private userRepository: UserRepository) {}

  async execute(userId: string): Promise<UserPublic> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new Error("사용자를 찾을 수 없습니다.");
    }

    const { password: _, ...userPublic } = user;
    return userPublic;
  }
}
