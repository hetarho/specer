# Tasks: Multi-Theme System

**Input**: Design documents from `/specs/001-multi-theme-system/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Tests**: Backend TDD는 Constitution III에 의해 필수. Frontend 컴포넌트 테스트는 Constitution IV에 의해 포함.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: 공유 스키마 정의 및 테스트 프레임워크 설정

- [x] T001 [P] Create theme slug enum and theme list constant in `packages/shared/src/schemas/theme.ts` — `themeSlugSchema` (z.enum), `THEME_LIST` 상수, `ThemeSlug` 타입 export
- [x] T002 [P] Create user settings schema in `packages/shared/src/schemas/user-settings.ts` — `userSettingsSchema`, `updateThemeRequestSchema`, `getUserSettingsResponseSchema`, `updateThemeResponseSchema` 및 타입 export
- [x] T003 [P] Export new schemas from `packages/shared/src/schemas/index.ts` and `packages/shared/src/index.ts`
- [x] T004 Install Vitest and supertest in `packages/backend/package.json` — `pnpm add -D vitest supertest @types/supertest`, create `packages/backend/vitest.config.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: 테마 CSS 토큰 시스템과 ThemeProvider — 모든 유저 스토리의 전제 조건

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 Define 5 theme CSS variable sets (light, dark, spring, afternoon, midnight) with 4 color families × 10 scales (-50~-900) + special tokens in `packages/frontend/src/index.css` — `:root` for light, `.dark`, `.spring`, `.afternoon`, `.midnight` 클래스 선택자. 각 테마에 `--primary-50`~`--primary-900`, `--secondary-50`~`--secondary-900`, `--accent-50`~`--accent-900`, `--muted-50`~`--muted-900` + background/foreground/card/border/input/ring/destructive 등 특수 토큰 정의 (oklch 값, 임시 구분 가능한 색상)
- [x] T006 Update `@theme inline` block in `packages/frontend/src/index.css` — `--color-primary-50: var(--primary-50)` ~ `--color-primary-900: var(--primary-900)` 매핑 추가 (4계열 × 10스케일 = 40개). 기존 `--color-primary: var(--primary-500)` 별칭으로 shadcn 호환 유지. `@custom-variant` 업데이트하여 커스텀 테마 클래스 지원
- [x] T007 Configure next-themes `ThemeProvider` in `packages/frontend/src/main.tsx` — `themes: ["light", "dark", "spring", "afternoon", "midnight", "system"]`, `attribute="class"`, `defaultTheme="system"`, `storageKey="specer-theme"`. Provider를 QueryClientProvider 안에 래핑
- [x] T008 Create Header layout component in `packages/frontend/src/components/layout/Header.tsx` — 앱 헤더 컨테이너, children prop으로 우측 액션 영역 지원, 시멘틱 `<header>` 태그 사용
- [x] T009 Integrate Header into root layout in `packages/frontend/src/routes/__root.tsx` — 로그인 상태에서만 Header 렌더링 (auth 상태 확인), 비로그인 시 Header 없이 Outlet만 렌더링

**Checkpoint**: Foundation ready — 5개 테마 CSS가 정의되고, ThemeProvider가 동작하며, Header 레이아웃이 준비됨

---

## Phase 3: User Story 1 — 테마 전환하기 (Priority: P1) 🎯 MVP

**Goal**: 로그인한 사용자가 헤더 드롭다운에서 5개 테마를 선택하면 즉시 색상이 변경된다

**Independent Test**: 로그인 후 헤더 드롭다운에서 light, dark, spring, afternoon, midnight를 각각 선택하고 색상 변경을 눈으로 확인

### Frontend Tests (Constitution IV — component test) ⚠️

> **NOTE: Write these tests FIRST or configure test framework before implementation**

- [ ] T010 [US1] Component test for ThemeDropdown (deferred — configure test framework first if needed) in `packages/frontend/src/components/theme/__tests__/ThemeDropdown.test.tsx` — 테마 목록 6개(5+system) 렌더링 확인, 선택 시 테마 변경 호출 확인, 현재 테마 표시 확인

### Implementation for User Story 1

- [x] T011 [P] [US1] Create theme definitions in `packages/frontend/src/lib/theme/themes.ts` — 각 테마의 slug, label(한국어 표시명), description을 정의하는 상수 배열. shared의 `ThemeSlug` 타입 활용
- [x] T012 [US1] Create ThemeDropdown component in `packages/frontend/src/components/theme/ThemeDropdown.tsx` — `useTheme()` hook으로 현재 테마 읽기/쓰기, 드롭다운 UI (테마 이름 + 현재 선택 표시), 키보드 네비게이션 지원, 시멘틱 마크업 (`<select>` 또는 shadcn DropdownMenu)
- [x] T013 [US1] Implement CSS transition strategy in `packages/frontend/src/components/theme/ThemeProvider.tsx` (또는 wrapper) — 테마 변경 시 `<html>`에 `theme-transitioning` 클래스 임시 추가 (200~300ms), `* { transition: color, background-color, border-color 250ms ease }` 적용, 전환 완료 후 클래스 제거
- [x] T014 [US1] Integrate ThemeDropdown into Header in `packages/frontend/src/components/layout/Header.tsx` — 우측 영역에 ThemeDropdown 배치

**Checkpoint**: 로그인 후 헤더에서 5개 테마 전환이 즉시 동작. 더미 색상으로 차이 확인 가능.

---

## Phase 4: User Story 2 — 시스템 환경설정 연동 (Priority: P2)

**Goal**: "system" 선택 시 OS의 다크/라이트 모드를 자동 감지하여 적용, OS 설정 변경 시 실시간 반영

**Independent Test**: "system" 선택 후 OS 다크모드 토글하여 앱 테마가 자동으로 따라 변하는지 확인

### Implementation for User Story 2

- [x] T015 [US2] Verify and configure system preference detection in next-themes setup — `enableSystem: true` 확인, `prefers-color-scheme` 미디어 쿼리 리스너가 실시간으로 동작하는지 검증. next-themes가 이를 내장 지원하므로 설정 확인 위주
- [x] T016 [US2] Handle edge case: OS가 prefers-color-scheme을 지원하지 않는 경우 — `packages/frontend/src/components/theme/ThemeProvider.tsx`에서 fallback을 light로 설정 (`defaultTheme="system"`, `fallback="light"` 등 next-themes 옵션 확인)
- [x] T017 [US2] Add "system" option UI indicator in ThemeDropdown — "system" 선택 시 현재 실제 적용된 테마(light/dark)를 부가 표시 (예: "시스템 (다크)")

**Checkpoint**: "system" 모드에서 OS 다크모드 전환 시 앱 테마가 자동 반영됨

---

## Phase 5: User Story 3 — 테마 선택 유지 및 크로스 디바이스 동기화 (Priority: P2)

**Goal**: 테마 선택이 localStorage(빠른 반응)와 서버(cross-device sync) 양쪽에 저장. 서버가 source of truth.

**Independent Test**: 테마 변경 후 다른 브라우저에서 로그인하여 같은 테마가 적용되는지 확인

### Backend Tests (TDD — write first, verify FAIL) ⚠️

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [x] T018 [P] [US3] Write contract test for UserSettingsRepository in `packages/backend/src/__tests__/user-settings.repository.test.ts` — findByUserId happy path (설정 반환), findByUserId not found (null 반환), upsert insert (새 설정 생성), upsert update on conflict (기존 설정 업데이트)
- [x] T019 [P] [US3] Write unit test for GetSettings use case in `packages/backend/src/__tests__/get-settings.usecase.test.ts` — 설정 존재 시 반환, 설정 없으면 기본값(theme: "system") 생성 후 반환, repository 호출 검증 (mock)
- [x] T020 [P] [US3] Write unit test for UpdateTheme use case in `packages/backend/src/__tests__/update-theme.usecase.test.ts` — 유효한 테마 slug로 upsert 성공, 유효하지 않은 slug 시 예외 발생, repository.upsert 호출 검증 (mock)
- [x] T021 [P] [US3] Write integration test for GET /user-settings in `packages/backend/src/__tests__/user-settings.get.test.ts` — 인증된 요청 시 설정 반환, 설정 없으면 기본값 자동 생성, 미인증 시 401
- [x] T022 [P] [US3] Write integration test for PATCH /user-settings/theme in `packages/backend/src/__tests__/user-settings.patch.test.ts` — 유효한 테마 slug로 업데이트 성공, 유효하지 않은 slug 시 400, 미인증 시 401

### Backend Implementation for User Story 3

- [x] T023 [P] [US3] Create domain entity and repository interface in `packages/backend/src/domain/user-settings/entity.ts` and `packages/backend/src/domain/user-settings/repository.ts` — `UserSettings` 인터페이스, `UserSettingsRepository` 인터페이스 (findByUserId, upsert)
- [x] T024 [US3] Add user_settings table to Drizzle schema in `packages/backend/src/infrastructure/db/schema.ts` — userId FK (unique, cascade delete), theme varchar(20) default 'system', timestamps
- [x] T025 [US3] Generate and run DB migration — `pnpm db:generate && pnpm db:migrate`
- [x] T026 [US3] Implement UserSettingsRepository in `packages/backend/src/infrastructure/repository/user-settings.repository.ts` — findByUserId (없으면 null), upsert (insert or update on conflict)
- [x] T027 [P] [US3] Create GetSettings use case in `packages/backend/src/application/user-settings/get-settings.usecase.ts` — 설정 조회, 없으면 기본값 생성 후 반환
- [x] T028 [P] [US3] Create UpdateTheme use case in `packages/backend/src/application/user-settings/update-theme.usecase.ts` — 테마 slug 검증 (shared schema), upsert
- [x] T029 [US3] Create presentation route in `packages/backend/src/presentation/routes/user-settings.ts` — `GET /user-settings` (authMiddleware → GetSettings), `PATCH /user-settings/theme` (authMiddleware → validate body → UpdateTheme)
- [x] T030 [US3] Register route in `packages/backend/src/app.ts` — userSettingsRouter 추가
- [x] T031 [US3] Verify all backend tests pass — `pnpm vitest run`

### Frontend Implementation for User Story 3

- [x] T032 [P] [US3] Create React Query hooks in `packages/frontend/src/lib/queries/user-settings.ts` — `userSettingsQueryOptions()` for GET, `useUpdateThemeMutation()` for PATCH (optimistic update: 로컬 즉시 반영 + 서버 비동기)
- [x] T033 [US3] Implement login sync flow — `packages/frontend/src/routes/index.tsx` 또는 적절한 위치에서 로그인 성공 시 `userSettingsQueryOptions` prefetch, 서버 테마로 next-themes `setTheme()` 호출 + localStorage 갱신
- [x] T034 [US3] Connect ThemeDropdown to server sync in `packages/frontend/src/components/theme/ThemeDropdown.tsx` — 테마 변경 시 `useUpdateThemeMutation` 호출 추가 (next-themes setTheme과 함께)
- [x] T035 [US3] Handle logout theme reset — `packages/frontend/src/pages/HomePage.tsx` (또는 logout 핸들러)에서 로그아웃 시 next-themes를 "system"으로 리셋, user-settings 쿼리 캐시 클리어
- [x] T036 [US3] Handle server sync failure gracefully — mutation onError에서 로컬 테마 유지 (next-themes가 이미 적용했으므로 롤백 불필요), 에러 로깅만 수행
- [x] T037 [US3] Handle login with server/local conflict — 로그인 시 서버 테마가 localStorage와 다르면 서버 값 우선 적용

**Checkpoint**: 테마 변경이 서버에 저장되고, 다른 기기에서 로그인 시 동일 테마 적용. 서버 실패 시 로컬 유지.

---

## Phase 6: User Story 4 — 색상 팔레트 미리보기 (Priority: P3)

**Goal**: 더미 UI 요소를 통해 현재 테마의 색상 팔레트를 한눈에 확인할 수 있다

**Independent Test**: 더미 영역에서 4개 색상 계열 × 10 스케일이 렌더링되고, 테마 전환 시 색상이 바뀌는지 확인

### Implementation for User Story 4

- [x] T038 [P] [US4] Create ThemePalette component in `packages/frontend/src/components/theme/ThemePalette.tsx` — 4개 색상 계열(primary, secondary, accent, muted) × 10 스케일(-50~-900) 스와치 그리드 렌더링, 각 스와치에 스케일 번호 표시, 특수 토큰(background, foreground, card, border 등) 별도 섹션
- [x] T039 [US4] Add ThemePalette to HomePage in `packages/frontend/src/pages/HomePage.tsx` — 현재 테마 이름 표시 + ThemePalette 컴포넌트 배치, 더미/개발용임을 표시하는 배너

**Checkpoint**: 로그인 후 홈페이지에서 모든 색상 토큰이 시각적으로 표시되고, 테마 전환 시 즉시 변경됨

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: 마이그레이션, 검증, 품질 확인

- [x] T040 Migrate existing shadcn component token references if needed — `bg-primary` → `bg-primary-500` 등의 매핑이 `@theme inline`에서 이미 처리되므로 기존 코드 변경 최소화. 필요시 `packages/frontend/src/components/ui/*.tsx` 확인
- [x] T041 Verify FOUC prevention — 초기 로드 시 next-themes inline script가 테마 클래스를 즉시 적용하는지 확인, 비로그인 페이지에서 system 테마가 깜빡임 없이 적용되는지 확인
- [x] T042 [P] Run `pnpm lint` and `pnpm format:check` — 전체 코드 lint/format 통과 확인, 문제 시 `pnpm lint:fix && pnpm format`으로 수정
- [x] T043 Run quickstart.md validation checklist — 9개 검증 항목 모두 확인

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on T001~T003 (shared schemas). BLOCKS all user stories.
- **US1 (Phase 3)**: Depends on Phase 2 completion — No dependencies on other stories
- **US2 (Phase 4)**: Depends on Phase 2 + US1 (ThemeDropdown 존재 필요)
- **US3 (Phase 5)**: Depends on Phase 2 + T004 (Vitest). Backend은 US1과 독립적으로 진행 가능. Frontend는 US1의 ThemeDropdown 필요.
- **US4 (Phase 6)**: Depends on Phase 2 (CSS 토큰). US1~US3과 독립적으로 진행 가능
- **Polish (Phase 7)**: Depends on all user stories complete

### User Story Dependencies

- **US1 (P1)**: Phase 2 완료 후 즉시 시작 가능. 다른 스토리에 의존하지 않음.
- **US2 (P2)**: US1의 ThemeDropdown 활용하지만, next-themes 설정 위주라 Phase 2 이후 병렬 가능
- **US3 (P2)**: Backend 부분은 Phase 2 이후 독립적으로 시작 가능. Frontend 부분은 US1 완료 후.
- **US4 (P3)**: Phase 2의 CSS 토큰만 있으면 독립적으로 개발 가능

### Within Each User Story

- Backend: Tests MUST be written and FAIL before implementation (Constitution III)
- Models/entities before services/use cases
- Services before presentation/routes
- Core implementation before integration

### Parallel Opportunities

- T001, T002, T003, T004: 모두 병렬 실행 가능
- T005, T006: 순차 (T006은 T005의 CSS 변수를 참조)
- T007, T008: 병렬 가능 (서로 다른 파일)
- T011: 다른 US1 태스크와 병렬 가능
- T018, T019, T020, T021, T022: 병렬 (서로 다른 테스트 파일)
- T023, T027, T028: 병렬 가능 (서로 다른 도메인 파일)
- T032: Backend 완료 후 Frontend 병렬 시작

---

## Parallel Example: User Story 3 (Backend)

```bash
# Launch ALL backend tests first (TDD):
Task T018: "Contract test for UserSettingsRepository"
Task T019: "Unit test for GetSettings use case"
Task T020: "Unit test for UpdateTheme use case"
Task T021: "Integration test for GET /user-settings"
Task T022: "Integration test for PATCH /user-settings/theme"

# After tests fail, launch domain layer in parallel:
Task T023: "Domain entity + repository interface"
Task T027: "GetSettings use case"
Task T028: "UpdateTheme use case"

# Then sequential: T024 → T025 → T026 → T029 → T030 → T031
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (shared schemas, vitest)
2. Complete Phase 2: Foundational (CSS themes, ThemeProvider, Header)
3. Complete Phase 3: User Story 1 (ThemeDropdown, transition)
4. **STOP and VALIDATE**: 5개 테마 전환이 즉시 동작하는지 확인
5. 이 시점에서 localStorage 기반 테마 전환 MVP 완성

### Incremental Delivery

1. Setup + Foundational → 테마 CSS 인프라 완성
2. US1 → 테마 전환 MVP 🎯
3. US2 → 시스템 환경설정 연동 추가
4. US3 → 서버 동기화 + 크로스 디바이스 지원
5. US4 → 개발용 팔레트 미리보기
6. Polish → 마이그레이션, 검증, 품질

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup together
2. Once Foundational starts:
   - Developer A: Phase 2 CSS + ThemeProvider → US1 → US2
   - Developer B: Phase 2 Header → US3 Backend (TDD) → US3 Frontend
   - Developer C: US4 (Phase 2 CSS 완료 후)
3. Polish phase: 전원 참여

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Backend tests MUST fail before implementation (Constitution III: Backend TDD)
- Frontend uses component tests + semantic HTML (Constitution IV)
- Shared schemas = single source of truth (Constitution I)
- 색상 값은 임시 — 사용자가 나중에 수정할 예정
- Commit after each task or logical group
- `pnpm lint && pnpm format:check` before every commit
