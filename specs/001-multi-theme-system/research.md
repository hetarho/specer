# Research: Multi-Theme System

**Feature**: 001-multi-theme-system
**Date**: 2026-03-19

## R1: Tailwind v4 멀티 테마 CSS 변수 전략

### Decision
CSS 클래스 선택자(`.theme-spring`, `.theme-afternoon` 등)로 테마별 CSS 변수를 정의하고, `@theme inline`에서 `var()` 참조를 통해 Tailwind 유틸리티 클래스와 연결한다.

### Rationale
- Tailwind v4는 `@theme inline` 블록에서 `--color-*` 변수를 정의하면 자동으로 유틸리티 클래스 생성
- CSS 클래스 기반 테마 전환은 JS에서 `document.documentElement.className`만 변경하면 되므로 가장 빠름
- 기존 `.dark` 클래스 패턴과 동일한 메커니즘 (`@custom-variant`와 호환)

### Alternatives Considered
- **CSS 파일 동적 로드**: 테마별 별도 CSS 파일 — 네트워크 요청 필요, FOUC 발생 가능성
- **CSS-in-JS**: 런타임 오버헤드, Tailwind 생태계와 맞지 않음
- **Tailwind 플러그인**: 복잡도 증가, v4와의 호환성 불확실

---

## R2: 스케일 색상 (-50~-900) 구현 방식

### Decision
각 테마 클래스 안에 `--primary-50` ~ `--primary-900`, `--secondary-50` ~ `--secondary-900` 등의 CSS 변수를 정의. `@theme inline`에서 `--color-primary-50: var(--primary-50)` 형태로 매핑하여 `bg-primary-50` ~ `bg-primary-900` 유틸리티 생성.

### Rationale
- Tailwind v4의 `@theme inline`은 `--color-{name}` 패턴을 자동으로 유틸리티 클래스로 변환
- `--color-primary-50`부터 `--color-primary-900`까지 정의하면 `bg-primary-50`, `text-primary-900` 등이 자동 생성됨
- 기존 `--color-primary`(스케일 없음)는 `--color-primary-500`의 별칭으로 처리하여 하위 호환

### Alternatives Considered
- **oklch 함수 기반 동적 계산**: `oklch(var(--primary-l-200) var(--primary-c) var(--primary-h))` — 유연하지만 CSS 변수가 3배로 증가하고 디버깅 어려움
- **PostCSS 플러그인**: 빌드 타임 처리 — Vite HMR과 충돌 가능성

---

## R3: 기존 shadcn 토큰 마이그레이션 전략

### Decision
기존 `--primary`(스케일 없음)는 `--primary-500`으로 매핑. `@theme inline`에서 `--color-primary: var(--primary-500)`으로 별칭 유지. 기존 shadcn 컴포넌트의 `bg-primary`, `text-primary-foreground` 등은 그대로 동작.

### Rationale
- shadcn 컴포넌트는 `bg-primary`, `text-primary-foreground` 등 스케일 없는 토큰을 사용
- 이를 `--primary-500`으로 매핑하면 기존 코드 변경 없이 호환 가능
- 새 코드에서는 `bg-primary-200` 등 스케일 지정 사용
- 기존 특수 토큰(foreground, card, border 등)은 그대로 유지

### Alternatives Considered
- **전면 교체**: 모든 기존 코드를 `bg-primary-500`으로 변경 — 불필요한 churn
- **별도 네임스페이스**: `bg-theme-primary-200` — 길고 불편

---

## R4: 테마 상태 관리 및 System Preference 감지

### Decision
next-themes 라이브러리를 활용하되, 커스텀 테마(spring, afternoon, midnight) 지원을 위해 `themes` 배열을 확장 설정. next-themes가 localStorage 저장, system preference 감지, FOUC 방지(inline script)를 모두 처리.

### Rationale
- next-themes 0.4.6이 이미 설치되어 있음 (sonner.tsx에서 사용 중)
- `ThemeProvider`의 `themes` prop으로 커스텀 테마 목록 전달 가능
- `attribute="class"` 설정으로 `<html>` 요소에 테마 클래스 적용
- `storageKey`로 localStorage 키 커스터마이즈 가능
- inline script를 통해 페이지 로드 전에 테마 클래스를 적용하여 FOUC 방지
- system preference 감지(`prefers-color-scheme`)를 내장 지원

### Alternatives Considered
- **직접 Context API 구현**: system preference 감지, FOUC 방지, SSR 호환 등을 직접 구현해야 함 — 이미 검증된 라이브러리가 있으므로 불필요
- **Zustand/Jotai**: 전역 상태 관리 — 테마 전환에는 과도하고 next-themes가 더 특화됨

---

## R5: 서버 동기화 전략

### Decision
React Query의 mutation/query 패턴 활용. 로그인 시 `GET /user-settings`로 서버 테마 조회 → localStorage 동기화. 테마 변경 시 localStorage 즉시 반영 + `PATCH /user-settings`로 비동기 서버 저장 (optimistic update).

### Rationale
- 프로젝트가 이미 TanStack React Query를 사용 중
- `useMutation`의 `onMutate`로 낙관적 업데이트, `onError`로 롤백 가능
- 서버 실패 시 localStorage 값은 유지되며, 다음 mutation에서 자연스럽게 재시도
- login 성공 시 `queryClient.prefetchQuery`로 사용자 설정을 미리 가져옴

### Alternatives Considered
- **WebSocket 실시간 동기화**: 테마 변경 빈도가 낮아 over-engineering
- **Service Worker 백그라운드 싱크**: 브라우저 지원 불균일, 복잡도 대비 이점 적음

---

## R6: 테스트 프레임워크 도입 (Backend TDD)

### Decision
Vitest를 backend 테스트 프레임워크로 도입. Express 통합 테스트에는 supertest 사용.

### Rationale
- Vitest는 Vite 기반 프로젝트와 자연스럽게 호환 (tsconfig, ESM 지원)
- Jest 대비 빠른 실행 속도, TypeScript 네이티브 지원
- supertest는 Express 통합 테스트의 사실상 표준
- Constitution III (Backend TDD)을 준수하기 위해 필수

### Alternatives Considered
- **Jest**: 설정 복잡, ESM 호환 이슈 빈번
- **Node.js 내장 test runner**: 생태계 미성숙, 리포터 제한적

---

## R7: CSS Transition 전략

### Decision
`*` 선택자에 색상 관련 속성의 transition을 적용. 테마 전환 시 `<html>`에 transition 클래스를 임시 추가하고, 전환 완료 후 제거.

### Rationale
- 상시 transition은 일반 인터랙션(hover 등)에도 200ms 지연을 유발
- 테마 전환 시에만 transition을 활성화하면 부작용 없이 부드러운 전환 가능
- `transitionend` 이벤트 또는 setTimeout으로 전환 후 클래스 제거

### Alternatives Considered
- **상시 transition**: `* { transition: color 200ms, background-color 200ms }` — hover/focus에도 지연 발생, UX 저하
- **View Transitions API**: 브라우저 지원 부족 (Safari 미지원)
