<!--
  Sync Impact Report
  ===========================
  Version change: N/A (initial) → 1.0.0
  Modified principles: N/A (all new)
  Added sections:
    - Core Principles (6 principles)
    - Architecture Constraints
    - Development Workflow
    - Governance
  Removed sections: N/A
  Templates requiring updates:
    - .specify/templates/plan-template.md — ✅ compatible (Constitution Check section exists)
    - .specify/templates/spec-template.md — ✅ compatible (User Scenarios section aligns with UX-first principle)
    - .specify/templates/tasks-template.md — ✅ compatible (test-first task ordering aligns with TDD/testing principles)
  Follow-up TODOs: None
-->

# Specer Constitution

## Core Principles

### I. Shared Contract First

FE/BE 간 코드 중복을 금지한다. 모든 API 요청/응답 스키마,
검증 로직, 타입 정의는 `packages/shared`의 Zod 스키마를
단일 소스로 사용해야 한다(Single Source of Truth).

- 새로운 API endpoint 추가 시 반드시 `packages/shared/src/schemas/`에
  스키마를 먼저 정의한 뒤, BE validation과 FE form/query에서 import한다.
- FE와 BE 양쪽에 동일한 목적의 타입이나 검증 로직이 존재하면
  Constitution 위반이다.
- 공유 스키마 변경 시 FE/BE 양쪽 영향도를 반드시 확인한다.

### II. UX First (최우선 원칙)

사용자 경험이 모든 기술적 의사결정의 최우선 기준이다.
어떤 기능이든 사용자 관점에서 놓치는 부분이 없어야 한다.

- 모든 사용자 인터랙션에 대해 로딩, 에러, 빈 상태(empty state),
  성공 피드백을 반드시 구현한다.
- 폼 제출 시 낙관적 업데이트 또는 명확한 진행 표시를 제공한다.
- 접근성(a11y) 기본 요건: 키보드 네비게이션, 포커스 관리,
  스크린 리더 호환성을 충족해야 한다.
- 에러 메시지는 사용자가 다음 행동을 알 수 있도록 구체적으로 작성한다.
- 네트워크 실패, 타임아웃 등 엣지 케이스에서도 UX가 깨지지 않아야 한다.

### III. Backend TDD (NON-NEGOTIABLE)

Backend 개발은 반드시 TDD(Test-Driven Development) 방식으로 진행한다.
이 원칙은 협상 불가능하다.

- Red-Green-Refactor 사이클을 엄격히 준수한다:
  1. 실패하는 테스트를 먼저 작성한다.
  2. 테스트를 통과하는 최소한의 구현을 작성한다.
  3. 리팩토링한다.
- Use Case(application layer) 단위로 테스트를 작성한다.
- Repository 인터페이스에 대한 contract 테스트를 작성한다.
- API endpoint에 대한 integration 테스트를 작성한다.
- 테스트 없는 BE 코드는 머지할 수 없다.

### IV. Frontend Testing Strategy

Frontend는 단위 테스트보다 Component 테스트와 E2E 테스트를 우선한다.
시멘틱 웹(Semantic Web)을 준수한다.

- Component 테스트: 사용자 관점에서 컴포넌트의 동작을 검증한다.
  내부 구현이 아닌 렌더링 결과와 인터랙션을 테스트한다.
- E2E 테스트: 핵심 사용자 시나리오(happy path)를 반드시 커버한다.
- 순수 유틸리티 함수에만 단위 테스트를 허용한다.
- 시멘틱 HTML을 준수한다: `<nav>`, `<main>`, `<section>`, `<article>`,
  `<header>`, `<footer>` 등 의미 있는 태그를 사용하고,
  `<div>`/`<span>` 남용을 금지한다.
- ARIA 속성을 적절히 사용하여 접근성을 보장한다.
- 테스트 선택자로 `data-testid`보다 시멘틱 역할(role) 기반 쿼리를 우선한다.

### V. Architecture Layer Discipline

FE와 BE 각각의 아키텍처에서 레이어 간 의존성 규칙을 위반할 수 없다.

**Backend (Clean Architecture / DDD)**:
- `domain` → 어떤 외부 레이어에도 의존하지 않는다.
  엔티티, 값 객체, 리포지토리 인터페이스만 포함한다.
- `application` → `domain`에만 의존한다.
  Use Case가 위치하며, infrastructure를 직접 참조할 수 없다.
- `infrastructure` → `domain`, `application`에 의존할 수 있다.
  리포지토리 구현, DB 연결, 외부 서비스 어댑터가 위치한다.
- `presentation` → `application`에 의존한다.
  라우트, 컨트롤러, 미들웨어가 위치한다.
- 의존성 방향: presentation → application → domain ← infrastructure

**Frontend (Feature-Sliced Design)**:
- 상위 레이어는 하위 레이어를 import할 수 있지만,
  하위 레이어가 상위 레이어를 import하는 것을 금지한다.
- `shared` → 어디에도 의존하지 않는 유틸, UI 컴포넌트, 타입.
- `pages` → `shared`, `components`를 사용할 수 있다.
- 컴포넌트 간 순환 의존(circular dependency)을 금지한다.

### VI. Code Quality

코드 품질은 기능 전달과 동등한 우선순위를 가진다.

- 커밋 전 반드시 `pnpm lint`와 `pnpm format:check`를 통과해야 한다.
- lint 에러는 `pnpm lint:fix`, 포맷 문제는 `pnpm format`으로
  수정한 후 커밋한다.
- 함수와 모듈은 단일 책임 원칙(SRP)을 따른다.
- 매직 넘버, 하드코딩된 문자열을 상수로 추출한다.
- 불필요한 주석 대신 자기 설명적인 코드를 작성한다.
- 타입 안전성: `any` 타입 사용을 금지한다.
  불가피한 경우 `unknown`을 사용하고 타입 가드로 좁힌다.

## Architecture Constraints

- **Monorepo 구조**: `packages/shared`, `packages/backend`,
  `packages/frontend`의 3-package 구조를 유지한다.
- **API 계약**: `packages/shared`의 Zod 스키마가 API 계약의
  유일한 소스이다. Swagger/OpenAPI 등 별도 정의를 두지 않는다.
- **DB 마이그레이션**: Drizzle ORM의 마이그레이션 기능을 사용한다.
  직접 SQL로 스키마를 변경하지 않는다.
- **환경 분리**: 환경별 설정은 환경 변수로 관리하며,
  코드에 하드코딩하지 않는다.

## Development Workflow

- **Backend 개발 순서**: 테스트 작성 → 테스트 실패 확인 → 구현 →
  테스트 통과 확인 → 리팩토링 → lint/format 확인 → 커밋
- **Frontend 개발 순서**: 시멘틱 마크업 설계 → 컴포넌트 구현 →
  Component 테스트 작성 → E2E 시나리오 확인 →
  lint/format 확인 → 커밋
- **공유 스키마 변경 시**: shared 스키마 수정 → BE 테스트 확인 →
  FE 타입 호환성 확인 → 양쪽 테스트 통과 확인 → 커밋
- **PR 리뷰 시 필수 확인 항목**:
  1. FE/BE 간 중복 코드 없는지
  2. 아키텍처 레이어 규칙 준수 여부
  3. 테스트 존재 여부 (BE: 필수, FE: 컴포넌트/E2E)
  4. 시멘틱 HTML 준수 여부
  5. UX 엣지 케이스 처리 여부

## Governance

이 Constitution은 Specer 프로젝트의 모든 개발 활동에 우선한다.

- **수정 절차**: Constitution 수정 시 변경 사유, 영향 범위,
  마이그레이션 계획을 문서화해야 한다.
- **버전 관리**: Semantic Versioning을 따른다.
  - MAJOR: 원칙 삭제 또는 비호환적 재정의
  - MINOR: 새 원칙 추가 또는 기존 원칙의 실질적 확장
  - PATCH: 문구 명확화, 오타 수정, 비의미적 개선
- **준수 검토**: 모든 PR 리뷰에서 Constitution 준수 여부를 확인한다.
- **런타임 가이드**: 개발 중 세부 지침은 CLAUDE.md를 참조한다.

**Version**: 1.0.0 | **Ratified**: 2026-03-17 | **Last Amended**: 2026-03-17
