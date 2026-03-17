import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import type { User } from "shared";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { removeToken } from "@/lib/api-client";
import { authKeys } from "@/lib/queries/auth";

interface Props {
  user: User;
}

export default function HomePage({ user }: Props) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const handleLogout = () => {
    removeToken();
    queryClient.removeQueries({ queryKey: authKeys.me });
    navigate({ to: "/login" });
  };

  return (
    <div className="flex min-h-svh items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm text-center">
        <CardHeader>
          <CardTitle className="text-2xl">환영합니다!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2 rounded-lg bg-muted p-4 text-left text-sm">
            <div className="flex justify-between">
              <span className="font-semibold text-muted-foreground">닉네임</span>
              <span>{user.nickname}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-muted-foreground">아이디</span>
              <span>{user.loginId}</span>
            </div>
          </div>
          <Button variant="destructive" className="w-full" onClick={handleLogout}>
            로그아웃
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
