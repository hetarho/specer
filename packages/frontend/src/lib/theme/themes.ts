import type { ThemeSlug } from "shared";

export interface ThemeDefinition {
  slug: ThemeSlug;
  label: string;
  description: string;
}

export const THEME_DEFINITIONS: ThemeDefinition[] = [
  { slug: "light", label: "라이트", description: "밝은 기본 테마" },
  { slug: "dark", label: "다크", description: "어두운 기본 테마" },
  { slug: "spring", label: "봄", description: "따뜻한 초록과 노랑의 봄 테마" },
  { slug: "afternoon", label: "오후", description: "포근한 주황과 앰버 톤" },
  { slug: "midnight", label: "자정", description: "깊은 파랑과 보라의 밤 테마" },
  { slug: "system", label: "시스템", description: "OS 설정에 따라 자동 전환" },
];
