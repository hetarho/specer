import { useTheme } from "next-themes";
import { useCallback, useEffect, useRef, useSyncExternalStore, useState } from "react";
import { THEME_DEFINITIONS } from "@/lib/theme/themes";
import { useUpdateThemeMutation } from "@/lib/queries/user-settings";

const TRANSITION_DURATION = 250;
const subscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeDropdown() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const menuRef = useRef<HTMLDivElement>(null);
  const updateThemeMutation = useUpdateThemeMutation();

  useEffect(() => {
    if (!open) return;
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const handleSelect = useCallback(
    (slug: string) => {
      setOpen(false);
      if (slug === theme) return;

      const root = document.documentElement;
      root.classList.add("theme-transitioning");
      setTheme(slug);
      updateThemeMutation.mutate(slug);

      setTimeout(() => {
        root.classList.remove("theme-transitioning");
      }, TRANSITION_DURATION);
    },
    [theme, setTheme, updateThemeMutation],
  );

  if (!mounted) return null;

  const currentDef = THEME_DEFINITIONS.find((t) => t.slug === theme);
  const displayLabel =
    theme === "system" && resolvedTheme
      ? `${currentDef?.label} (${resolvedTheme === "dark" ? "다크" : "라이트"})`
      : (currentDef?.label ?? theme);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-sm text-card-foreground hover:bg-accent-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="테마 선택"
      >
        <span>{displayLabel}</span>
        <svg
          className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="테마 목록"
          className="absolute right-0 z-50 mt-1 w-48 rounded-md border border-border bg-popover py-1 shadow-lg"
        >
          {THEME_DEFINITIONS.map((def) => (
            <li
              key={def.slug}
              role="option"
              aria-selected={theme === def.slug}
              tabIndex={0}
              onClick={() => handleSelect(def.slug)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleSelect(def.slug);
                }
              }}
              className={`flex cursor-pointer items-center justify-between px-3 py-2 text-sm hover:bg-accent-100 ${
                theme === def.slug ? "font-medium text-primary-500" : "text-popover-foreground"
              }`}
            >
              <div>
                <div>{def.label}</div>
                <div className="text-xs text-muted-foreground">{def.description}</div>
              </div>
              {theme === def.slug && (
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
