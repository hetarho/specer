import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";
import { useQuery, type QueryClient } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/sonner";
import { Header } from "@/components/layout/Header";
import { meQueryOptions } from "@/lib/queries/auth";

export interface RouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootComponent,
});

function RootComponent() {
  const { data: user } = useQuery({ ...meQueryOptions(), retry: false });

  return (
    <>
      {user && <Header />}
      <Outlet />
      <Toaster />
    </>
  );
}
