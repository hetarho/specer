import type { User } from "./entity";

export interface UserRepository {
  findByLoginId(loginId: string): Promise<User | null>;
  findById(id: string): Promise<User | null>;
  create(user: Omit<User, "id" | "createdAt" | "updatedAt">): Promise<User>;
}
