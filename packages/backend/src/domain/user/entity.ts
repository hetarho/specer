export interface User {
  id: string;
  loginId: string;
  password: string;
  nickname: string;
  createdAt: Date;
  updatedAt: Date;
}

export type UserPublic = Omit<User, "password">;
