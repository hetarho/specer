import { createFileRoute, redirect } from "@tanstack/react-router";
import { useTheme } from "next-themes";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { meQueryOptions } from "@/lib/queries/auth";
import { userSettingsQueryOptions } from "@/lib/queries/user-settings";
import HomePage from "@/pages/HomePage";

export const Route = createFileRoute("/")({
  beforeLoad: async ({ context }) => {
    const user = await context.queryClient.ensureQueryData(meQueryOptions()).catch(() => null);

    if (!user) {
      throw redirect({ to: "/login" });
    }

    // Prefetch user settings on login
    context.queryClient.prefetchQuery(userSettingsQueryOptions());

    return { user };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { user } = Route.useRouteContext();
  const { setTheme } = useTheme();
  const { data: settings } = useQuery(userSettingsQueryOptions());

  // Sync server theme on login (server is source of truth)
  useEffect(() => {
    if (settings?.theme) {
      setTheme(settings.theme);
    }
  }, [settings?.theme, setTheme]);

  return <HomePage user={user} />;
}
