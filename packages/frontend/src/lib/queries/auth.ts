import { queryOptions } from "@tanstack/react-query";
import type { GetMeResponse, LoginRequest, LoginResponse } from "shared";
import { api, setToken } from "@/lib/api-client";

export const authKeys = {
  me: ["auth", "me"] as const,
};

export function meQueryOptions() {
  return queryOptions({
    queryKey: authKeys.me,
    queryFn: () => api.get<GetMeResponse>("/auth/me"),
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
}

export async function loginMutation(data: LoginRequest): Promise<LoginResponse> {
  const result = await api.post<LoginResponse>("/auth/login", data);
  setToken(result.token);
  return result;
}
