const API_URL = "http://localhost:3000";
const TOKEN_KEY = "token";

export interface User {
  id: string;
  loginId: string;
  nickname: string;
  createdAt: string;
  updatedAt: string;
}

interface LoginResponse {
  token: string;
  user: User;
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export async function login(
  loginId: string,
  password: string
): Promise<LoginResponse> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ loginId, password }),
  });

  if (!res.ok) {
    const body = await res.json();
    throw new Error(body.error || "로그인에 실패했습니다.");
  }

  return res.json();
}

export async function fetchMe(): Promise<User> {
  const token = getToken();
  const res = await fetch(`${API_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    throw new Error("인증이 만료되었습니다.");
  }

  return res.json();
}
