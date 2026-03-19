# Quickstart: Multi-Theme System

**Feature**: 001-multi-theme-system
**Date**: 2026-03-19

## Prerequisites

- Node.js 22+, pnpm
- PostgreSQL (로컬 또는 Docker)
- 프로젝트 클론 및 의존성 설치 완료 (`pnpm install`)

## 구현 순서 요약

### Phase 1: Shared 스키마 정의

```bash
# packages/shared/src/schemas/ 에 theme.ts, user-settings.ts 생성
# → themeSlugSchema, userSettingsSchema, updateThemeRequestSchema 등
```

### Phase 2: Backend (TDD)

```bash
# 1. Vitest + supertest 설치
cd packages/backend
pnpm add -D vitest supertest @types/supertest

# 2. DB 마이그레이션
# schema.ts에 user_settings 테이블 추가 후:
pnpm db:generate
pnpm db:migrate

# 3. TDD 순서
# - 테스트 작성 (실패) → 구현 → 테스트 통과 → 리팩토링
# - domain/user-settings/ (entity, repository interface)
# - application/user-settings/ (get-settings, update-theme usecases)
# - infrastructure/repository/ (user-settings.repository.ts)
# - presentation/routes/ (user-settings.ts)
```

### Phase 3: Frontend CSS 테마 토큰

```bash
# 1. index.css에 테마별 CSS 변수 정의
#    - :root (light), .dark, .spring, .afternoon, .midnight
#    - 각 테마: --primary-50 ~ --primary-900, --secondary-50 ~ --secondary-900 등
# 2. @theme inline 블록에 --color-primary-50: var(--primary-50) 등 매핑
# 3. 기존 --color-primary → var(--primary-500) 으로 매핑하여 호환 유지
```

### Phase 4: Frontend 테마 기능

```bash
# 1. ThemeProvider 설정 (next-themes 확장)
#    - themes: ["light", "dark", "spring", "afternoon", "midnight", "system"]
#    - attribute: "class"
# 2. Header 컴포넌트 생성 + ThemeDropdown
# 3. React Query hooks (user-settings 조회/수정)
# 4. 로그인 시 서버 테마 동기화
# 5. 더미 팔레트 미리보기 컴포넌트
```

### Phase 5: 기존 코드 마이그레이션

```bash
# shadcn 컴포넌트의 기존 토큰 사용은 호환 유지되므로 최소한의 변경
# 신규 코드에서 스케일 토큰 사용 시작
```

## 검증 체크리스트

- [ ] 5개 테마 전환이 즉시 반영되는가
- [ ] System 모드에서 OS 다크모드 감지가 동작하는가
- [ ] 새로고침 후 테마가 유지되는가
- [ ] 다른 브라우저에서 로그인 시 같은 테마가 적용되는가
- [ ] 비로그인 페이지에서 기본 테마(system)가 적용되는가
- [ ] `bg-primary-200`, `text-secondary-600` 등 스케일 클래스가 동작하는가
- [ ] FOUC 없이 초기 로드되는가
- [ ] 서버 저장 실패 시 로컬 테마가 유지되는가
- [ ] `pnpm lint` 및 `pnpm format:check` 통과
