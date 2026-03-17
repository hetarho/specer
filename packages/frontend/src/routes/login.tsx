import { createFileRoute, redirect } from "@tanstack/react-router";
import { meQueryOptions } from "@/lib/queries/auth";
import LoginPage from "@/pages/LoginPage";

export const Route = createFileRoute("/login")({
  beforeLoad: async ({ context }) => {
    const user = await context.queryClient.ensureQueryData(meQueryOptions()).catch(() => null);

    if (user) {
      throw redirect({ to: "/" });
    }
  },
  component: LoginPage,
});
