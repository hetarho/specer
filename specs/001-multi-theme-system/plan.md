# Implementation Plan: Multi-Theme System

**Branch**: `001-multi-theme-system` | **Date**: 2026-03-19 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-multi-theme-system/spec.md`

## Summary

Tailwind CSS v4 토큰 기반 멀티 테마 시스템 구현. 5개 내장 테마(light, dark, spring, afternoon, midnight) + system 옵션을 제공하며, CSS 변수와 `@theme inline`을 활용하여 `bg-primary-200` 형식의 스케일 색상을 지원한다. 테마 선택은 localStorage(캐시)와 서버 사용자 설정(source of truth) 이중 저장 방식으로 크로스 디바이스 동기화를 지원한다.

## Technical Context

**Language/Version**: TypeScript 5.9.3
**Primary Dependencies**:
- Frontend: React 19, Vite 7.3, TanStack Router 1.x, TanStack React Query 5.x, Tailwind CSS 4.2, next-themes 0.4.6, shadcn/ui (Base UI), class-variance-authority
- Backend: Express 5.2, Drizzle ORM 0.45, PostgreSQL, jsonwebtoken, bcrypt
- Shared: Zod 4.3

**Storage**: PostgreSQL (via Drizzle ORM) + localStorage (클라이언트 캐시)
**Testing**: 미설정 상태 — Backend TDD 원칙에 따라 Vitest 도입 필요
**Target Platform**: Web (SPA, Vite dev server + Express API)
**Project Type**: Web application (monorepo: packages/frontend + packages/backend + packages/shared)
**Performance Goals**: 테마 전환 500ms 이내, FOUC 방지, 서버 동기화 시 UI 차단 없음
**Constraints**: 기존 shadcn 토큰을 스케일 기반으로 통일 (마이그레이션 필요), Tailwind v4 `@theme inline` 문법 사용
**Scale/Scope**: 5개 내장 테마, 4 색상 계열 × 10 스케일 + 특수 토큰

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Shared Contract First | ✅ Pass | 테마 설정 API의 request/response 스키마를 `packages/shared`에 Zod로 정의. 테마 slug 목록도 shared에서 관리 |
| II. UX First | ✅ Pass | FOUC 방지, 200~300ms 전환 animation, 서버 실패 시 로컬 폴백, 로딩/에러 상태 처리 명시 |
| III. Backend TDD | ⚠️ Action Required | 테스트 프레임워크 미설정. Vitest 도입 후 TDD로 진행 필요 |
| IV. Frontend Testing | ✅ Pass | 테마 드롭다운 컴포넌트 테스트, 테마 전환 E2E 시나리오 계획 |
| V. Architecture Layer Discipline | ✅ Pass | BE: domain(entity/repository) → application(usecase) → infrastructure(impl) → presentation(route). FE: shared → components → pages |
| VI. Code Quality | ✅ Pass | lint/format 통과 필수, `any` 금지, 상수 추출 |

**Gate Result**: PASS (III은 Phase 0 연구에서 Vitest 설정 포함)

## Project Structure

### Documentation (this feature)

```text
specs/001-multi-theme-system/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
│   └── theme-api.md     # Theme settings API contract
└── tasks.md             # Phase 2 output (/speckit.tasks)
```

### Source Code (repository root)

```text
packages/shared/src/
├── schemas/
│   ├── theme.ts              # 테마 slug enum, 설정 스키마 (Zod)
│   └── user-settings.ts      # 사용자 설정 스키마 (Zod)

packages/backend/src/
├── domain/
│   └── user-settings/
│       ├── entity.ts         # UserSettings 엔티티 인터페이스
│       └── repository.ts     # UserSettingsRepository 인터페이스
├── application/
│   └── user-settings/
│       ├── get-settings.usecase.ts
│       └── update-theme.usecase.ts
├── infrastructure/
│   ├── db/
│   │   └── schema.ts         # user_settings 테이블 추가
│   └── repository/
│       └── user-settings.repository.ts
└── presentation/
    └── routes/
        └── user-settings.ts  # GET/PATCH /user-settings

packages/frontend/src/
├── components/
│   ├── theme/
│   │   ├── ThemeProvider.tsx      # Context + localStorage + system detection
│   │   ├── ThemeDropdown.tsx      # 헤더 드롭다운 UI
│   │   └── ThemePalette.tsx       # 더미 색상 미리보기
│   └── layout/
│       └── Header.tsx             # 앱 헤더 (테마 드롭다운 포함)
├── lib/
│   ├── queries/
│   │   └── user-settings.ts      # 설정 조회/수정 React Query hooks
│   └── theme/
│       └── themes.ts             # 테마 정의 (CSS 변수 매핑)
├── styles/
│   └── themes/                   # 테마별 CSS 변수 파일 (또는 index.css에 통합)
└── pages/
    └── HomePage.tsx               # 더미 팔레트 포함
```

**Structure Decision**: 기존 monorepo 3-package 구조(shared/backend/frontend) 유지. 테마 관련 코드는 각 패키지의 기존 아키텍처 패턴을 따라 배치.

## Complexity Tracking

> No violations detected. No justification needed.
