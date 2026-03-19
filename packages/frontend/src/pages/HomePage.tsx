import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useTheme } from "next-themes";
import type { User } from "shared";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemePalette } from "@/components/theme/ThemePalette";

import { removeToken } from "@/lib/api-client";
import { authKeys } from "@/lib/queries/auth";
import { userSettingsKeys } from "@/lib/queries/user-settings";

interface Props {
  user: User;
}

export default function HomePage({ user }: Props) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { setTheme } = useTheme();

  const handleLogout = () => {
    removeToken();
    setTheme("system");
    queryClient.removeQueries({ queryKey: authKeys.me });
    queryClient.removeQueries({ queryKey: userSettingsKeys.settings });
    navigate({ to: "/login" });
  };

  return (
    <main className="min-h-svh bg-background p-4">
      <div className="mx-auto max-w-3xl space-y-6">
        <Card className="text-center">
          <CardHeader>
            <CardTitle className="text-2xl">환영합니다!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2 rounded-lg bg-muted-100 p-4 text-left text-sm">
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

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">테마 팔레트 미리보기</CardTitle>
            <p className="text-sm text-muted-foreground">
              개발용 — 현재 테마의 색상 토큰을 확인합니다. 색상 값은 임시이며 나중에 수정됩니다.
            </p>
          </CardHeader>
          <CardContent>
            <ThemePalette />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
