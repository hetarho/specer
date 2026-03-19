import { queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";
import type { GetUserSettingsResponse, UpdateThemeResponse } from "shared";
import { api } from "@/lib/api-client";

export const userSettingsKeys = {
  settings: ["user-settings"] as const,
};

export function userSettingsQueryOptions() {
  return queryOptions({
    queryKey: userSettingsKeys.settings,
    queryFn: () => api.get<GetUserSettingsResponse>("/user-settings"),
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
}

export function useUpdateThemeMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (theme: string) =>
      api.patch<UpdateThemeResponse>("/user-settings/theme", { theme }),
    onSuccess: (data) => {
      queryClient.setQueryData(userSettingsKeys.settings, data);
    },
  });
}
