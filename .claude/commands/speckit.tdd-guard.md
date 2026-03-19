---
description: Validate tasks.md for TDD compliance based on constitution principles, auto-generate missing test tasks, and enforce Red-Green-Refactor order during implementation.
---

## User Input

```text
$ARGUMENTS
```

You **MUST** consider the user input before proceeding (if not empty).

## Purpose

이 커맨드는 Constitution III(Backend TDD)와 IV(Frontend Testing Strategy)를 tasks.md 수준에서 강제한다.
`/speckit.implement` 실행 전에 자동으로 호출되어, 테스트 태스크가 누락된 구현 태스크를 찾아내고 보완한다.

**왜 이게 필요한가**: spec-kit의 tasks 템플릿은 테스트를 "선택사항"으로 취급하지만,
프로젝트 Constitution은 Backend TDD를 NON-NEGOTIABLE로 정의한다.
이 간극 때문에 테스트 없이 구현이 진행되는 문제가 발생한다.
이 스킬은 그 간극을 메운다.

## Outline

### Step 1: Load Context

1. Run `.specify/scripts/bash/check-prerequisites.sh --json --require-tasks --include-tasks` from repo root and parse FEATURE_DIR and AVAILABLE_DOCS list. All paths must be absolute.

2. Read the following files from FEATURE_DIR:
   - **REQUIRED**: `tasks.md`
   - **REQUIRED**: Read `.specify/memory/constitution.md` to extract testing principles
   - **IF EXISTS**: `plan.md` (tech stack, architecture)
   - **IF EXISTS**: `contracts/` (API contracts — used to generate contract test tasks)
   - **IF EXISTS**: `data-model.md` (entities — used to identify what needs testing)

### Step 2: Parse Constitution Testing Rules

Constitution에서 테스팅 관련 원칙을 추출한다:

- **Principle III (Backend TDD)**: Backend 코드는 반드시 TDD. Red-Green-Refactor 필수.
  - Use Case 단위 테스트
  - Repository contract 테스트
  - API endpoint integration 테스트
  - 테스트 없는 BE 코드는 머지 불가

- **Principle IV (Frontend Testing)**: Component 테스트 + E2E 우선.
  - 사용자 관점 컴포넌트 동작 검증
  - 핵심 시나리오 E2E 커버
  - 순수 유틸리티만 단위 테스트

이 원칙들이 constitution에 존재하는지 확인한다.
만약 constitution에 테스팅 원칙이 없다면 → 경고만 출력하고 종료.
원칙이 있다면 → Step 3으로 진행.

### Step 3: Analyze tasks.md

tasks.md를 파싱하여 모든 태스크를 분류한다:

#### 3-1. 태스크 분류 기준

각 태스크를 아래 카테고리로 분류한다:

| Category | Detection Pattern | Example |
|----------|------------------|---------|
| **Backend Test** | 파일 경로에 `test`, `spec`, `__tests__` 포함 + backend 패키지 | `Write contract test for GET /user-settings in packages/backend/src/__tests__/...` |
| **Backend Implementation** | backend 패키지의 domain/application/infrastructure/presentation 경로 | `Create UserSettings entity in packages/backend/src/domain/...` |
| **Frontend Test** | 파일 경로에 `test`, `spec`, `__tests__` 포함 + frontend 패키지 | `Component test for ThemeDropdown in packages/frontend/src/components/theme/__tests__/...` |
| **Frontend Implementation** | frontend 패키지의 components/pages/lib 경로 | `Create ThemeDropdown in packages/frontend/src/components/...` |
| **Setup/Infra** | 설정, 의존성, 스키마 등 | `Install Vitest`, `Create shared schema` |
| **Polish** | 리팩토링, lint, 문서화 등 | `Run pnpm lint`, `Documentation updates` |

#### 3-2. 매핑 분석

Backend implementation 태스크들을 아키텍처 레이어별로 그룹핑한다:

- **Domain layer** (entity, repository interface) → contract test 필요
- **Application layer** (use case) → use case unit test 필요
- **Presentation layer** (route, controller) → integration test 필요
- **Infrastructure layer** (repository impl) → contract test에서 커버

Frontend implementation 태스크들을 분석한다:

- **Interactive components** (사용자 인터랙션이 있는 컴포넌트) → component test 필요
- **Pure display components** (정적 렌더링만) → test 선택사항
- **Utility/hook** → unit test 필요 (순수 함수인 경우)

#### 3-3. 누락 탐지

각 implementation 태스크에 대해 대응하는 test 태스크가 **같은 User Story phase 내에서, implementation 태스크보다 앞 순서에** 존재하는지 확인한다.

**Backend 누락 판정 기준** (Constitution III 기반):
- Presentation route가 있는데 integration test가 없으면 → MISSING
- Use case가 있는데 use case test가 없으면 → MISSING
- Repository interface가 있는데 contract test가 없으면 → MISSING

**Frontend 누락 판정 기준** (Constitution IV 기반):
- Interactive component가 있는데 component test가 없으면 → MISSING
- 단, "deferred"로 표시된 태스크는 WARNING (MISSING이 아님)

### Step 4: Report & Fix

#### 4-1. 검증 결과 리포트

아래 형식으로 검증 결과를 출력한다:

```text
## TDD Guard Report

### Constitution Compliance Check

| Principle | Status | Details |
|-----------|--------|---------|
| III. Backend TDD | ✓ PASS / ✗ FAIL | N개 BE 태스크 중 M개 테스트 누락 |
| IV. Frontend Testing | ✓ PASS / ⚠ WARN | N개 컴포넌트 중 M개 테스트 누락 |

### Missing Test Tasks

#### Backend (BLOCKING - Constitution III)

| Implementation Task | Missing Test Type | Suggested Test |
|--------------------|--------------------|----------------|
| T020 [US3] Create domain entity | Contract test | `packages/backend/src/__tests__/user-settings.entity.test.ts` |
| T024 [US3] GetSettings use case | Use case test | `packages/backend/src/__tests__/get-settings.usecase.test.ts` |

#### Frontend (WARNING - Constitution IV)

| Implementation Task | Missing Test Type | Suggested Test |
|--------------------|--------------------|----------------|
| T011 [US1] ThemeDropdown component | Component test | `packages/frontend/src/components/theme/__tests__/ThemeDropdown.test.tsx` |

### Execution Order Issues

| Issue | Task | Problem |
|-------|------|---------|
| Test after implementation | T014 comes after T011-T013 | Test must precede implementation |
```

#### 4-2. 자동 수정

**Backend 누락 (BLOCKING)**: Constitution III는 NON-NEGOTIABLE이므로 자동으로 수정한다.

1. 누락된 테스트 태스크를 생성한다:
   - 태스크 ID는 해당 User Story phase 내에서 implementation 태스크 **앞에** 삽입할 수 있는 번호를 부여한다
   - 기존 태스크 ID와 충돌하면 해당 phase의 모든 태스크 ID를 재번호화한다
   - `[P]` 마커: 다른 테스트 태스크와 병렬 가능하면 추가
   - `[Story]` 라벨: 대응하는 implementation 태스크와 동일

2. 테스트 태스크 내용 생성 규칙:
   - **Contract test**: `Write contract test for [Entity/Repository] in [test-path]` — repository interface의 메서드별 시나리오 (happy path, not found, conflict 등)
   - **Use case test**: `Write unit test for [UseCase] in [test-path]` — use case의 입력/출력/예외 시나리오
   - **Integration test**: `Write integration test for [HTTP Method] [endpoint] in [test-path]` — 인증, 검증, 성공/실패 시나리오
   - contracts/ 디렉토리가 있으면 contract 내용을 반영한다

3. 테스트 섹션 헤더 추가:
   - 해당 User Story phase에 `### Backend Tests (TDD — write first, verify FAIL)` 섹션이 없으면 생성
   - 섹션에 `> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**` 추가

**Frontend 누락 (WARNING)**: Constitution IV는 component test를 권장하지만 강제 수준이 다르다.

1. 누락된 component test 태스크를 생성하되, description에 "(deferred — configure test framework first if needed)" 표시
2. 사용자에게 포함 여부를 확인한다

**순서 문제**: 테스트 태스크가 implementation 태스크 뒤에 위치하면:
1. 테스트 태스크를 implementation 태스크 앞으로 이동
2. 태스크 ID 재번호화

#### 4-3. tasks.md 업데이트

수정 사항을 tasks.md에 직접 반영한다:
- 새 테스트 태스크 삽입
- 순서 변경 반영
- ID 재번호화 (필요시)
- 변경 사항을 diff 형식으로 출력하여 사용자가 확인할 수 있게 한다

### Step 5: TDD Execution Guide

수정된 tasks.md 기반으로, 각 User Story의 실행 순서를 명시한다:

```text
### Execution Order (TDD Enforced)

**User Story 3 — Backend**:
1. T018, T019 [P] — Write contract tests → run → verify FAIL (Red)
2. T020 — Implement domain entity → run T018 → verify partial pass
3. T021-T023 — Implement infrastructure → run all tests → verify GREEN
4. T024, T025 [P] — Implement use cases → run tests → verify GREEN
5. T026-T027 — Implement routes → run ALL tests → verify GREEN (Green)
6. T028 — Final test run + refactor if needed (Refactor)
```

### Step 6: Final Summary

```text
## Summary

- Backend test tasks added: N
- Frontend test tasks added: M (deferred: K)
- Tasks reordered: L
- tasks.md updated: ✓

Constitution compliance: Backend TDD ✓ | Frontend Testing ⚠/✓
```

## Notes

- 이 커맨드는 `/speckit.implement` 전에 `before_implement` hook으로 자동 실행되도록 설계되었다.
- Constitution에 테스팅 원칙이 없는 프로젝트에서는 경고만 출력하고 tasks.md를 수정하지 않는다.
- 이미 모든 테스트가 존재하고 순서도 올바르면 "All clear" 메시지만 출력한다.
- `$ARGUMENTS`로 `--dry-run`을 전달하면 tasks.md를 수정하지 않고 리포트만 출력한다.
- `$ARGUMENTS`로 `--skip-frontend`를 전달하면 Frontend 검증을 건너뛴다.
