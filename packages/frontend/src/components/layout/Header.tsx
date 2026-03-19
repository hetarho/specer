import type { ReactNode } from "react";
import { ThemeDropdown } from "@/components/theme/ThemeDropdown";

interface HeaderProps {
  actions?: ReactNode;
}

export function Header({ actions }: HeaderProps) {
  return (
    <header className="flex h-14 items-center justify-between border-b border-border px-4">
      <div className="flex items-center gap-2">
        <span className="text-lg font-semibold text-foreground">Specer</span>
      </div>
      <nav className="flex items-center gap-2">
        <ThemeDropdown />
        {actions}
      </nav>
    </header>
  );
}
