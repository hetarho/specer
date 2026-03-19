# Feature Specification: Multi-Theme System

**Feature Branch**: `001-multi-theme-system`
**Created**: 2026-03-19
**Status**: Draft
**Input**: User description: "여러 테마(dark, light, system + 감성 테마)를 선택하여 사용할 수 있는 Tailwind CSS 토큰 기반 멀티 테마 시스템 구현"

## Clarifications

### Session 2026-03-19

- Q: 기존 shadcn 스케일 없는 토큰(`bg-primary`)과 새 스케일 토큰(`bg-primary-200`)의 관계? → A: 기존 `bg-primary`를 특정 스케일(예: `primary-500`)로 매핑하고, 모든 코드를 스케일 기반으로 통일
- Q: 비로그인 페이지에서의 테마 적용 범위? → A: 비로그인 페이지는 항상 기본 테마(system), 로그인 후에만 저장된 테마 적용. 드롭다운은 로그인 후에만 노출
- Q: 테마 전환 시 애니메이션 방식? → A: 짧은 CSS transition(200~300ms)으로 부드럽게 전환

## User Scenarios & Testing *(mandatory)*

### User Story 1 - 테마 전환하기 (Priority: P1)

로그인한 사용자가 헤더의 드롭다운에서 원하는 테마를 선택하면, 앱 전체의 색상이 즉시 해당 테마로 변경된다. dark, light 외에도 spring, afternoon 같은 감성적인 테마를 선택할 수 있다.

**Why this priority**: 테마 전환은 이 기능의 핵심 가치이다. 사용자가 직접 테마를 고르고 결과를 즉시 볼 수 있어야 나머지 기능(시스템 연동, 저장 등)이 의미를 가진다.

**Independent Test**: 로그인 후 헤더 드롭다운에서 5개 테마(light, dark, spring, afternoon, midnight)를 각각 선택하고 색상 변경을 눈으로 확인할 수 있다.

**Acceptance Scenarios**:

1. **Given** 사용자가 로그인한 상태, **When** 헤더의 테마 드롭다운을 클릭, **Then** 사용 가능한 테마 목록(light, dark, spring, afternoon, midnight, system)이 표시된다
2. **Given** 테마 목록이 표시된 상태, **When** "spring" 테마를 선택, **Then** 페이지 전체의 색상이 즉시 spring 테마 팔레트로 변경된다
3. **Given** 테마가 적용된 상태, **When** 다른 페이지로 이동, **Then** 선택한 테마가 유지된다

---

### User Story 2 - 시스템 환경설정 연동 (Priority: P2)

사용자가 "system" 옵션을 선택하면 OS의 다크/라이트 모드 설정을 자동으로 감지하여 적용한다. OS 설정이 변경되면 앱 테마도 자동으로 따라 변경된다.

**Why this priority**: 많은 사용자가 OS 설정에 맞춰 테마가 자동 적용되길 기대하므로, 기본적인 테마 전환 다음으로 중요하다.

**Independent Test**: "system" 선택 후 OS 다크모드를 켜고 끄면서 앱 테마가 자동으로 따라 변하는지 확인할 수 있다.

**Acceptance Scenarios**:

1. **Given** 사용자가 "system" 테마를 선택한 상태, **When** OS가 다크 모드로 설정되어 있음, **Then** 앱이 dark 테마로 표시된다
2. **Given** "system" 테마가 적용된 상태, **When** OS의 다크/라이트 모드 설정이 변경됨, **Then** 앱 테마가 자동으로 변경된 설정에 맞춰 전환된다

---

### User Story 3 - 테마 선택 유지 및 크로스 디바이스 동기화 (Priority: P2)

사용자가 선택한 테마가 브라우저를 닫았다가 다시 열어도 유지된다. 또한 테마 선택이 사용자 설정(서버)에 저장되어, 다른 기기나 브라우저에서 로그인해도 동일한 테마가 적용된다. 로컬 스토리지는 빠른 반응성을 위한 캐시 역할을 하고, 서버 설정이 원본(source of truth) 역할을 한다.

**Why this priority**: 매번 다시 테마를 선택해야 한다면 사용자 경험이 크게 저하되며, 여러 기기에서 일관된 경험을 제공하는 것이 중요하다.

**Independent Test**: 테마를 변경한 후 다른 브라우저/기기에서 로그인하여 같은 테마가 적용되는지 확인할 수 있다.

**Acceptance Scenarios**:

1. **Given** 사용자가 "afternoon" 테마를 선택, **When** 페이지를 새로고침, **Then** "afternoon" 테마가 그대로 적용되어 있다
2. **Given** 사용자가 "midnight" 테마를 선택 후 브라우저를 닫음, **When** 같은 주소로 다시 접속, **Then** "midnight" 테마가 적용되어 있다
3. **Given** 사용자가 기기 A에서 "spring" 테마를 선택, **When** 기기 B에서 같은 계정으로 로그인, **Then** "spring" 테마가 적용되어 있다
4. **Given** 서버에 저장된 테마와 로컬 스토리지의 테마가 다른 경우, **When** 로그인 시, **Then** 서버에 저장된 테마가 우선 적용되고 로컬 스토리지도 갱신된다

---

### User Story 4 - 색상 팔레트 미리보기 (Priority: P3)

테마가 적용된 상태에서 더미 UI 요소를 통해 현재 테마의 색상 팔레트를 한눈에 확인할 수 있다. primary, secondary, accent, muted 등 모든 색상 토큰과 -50~-900 스케일이 시각적으로 표시된다.

**Why this priority**: 색상 팔레트를 직접 눈으로 확인하고 수정하기 위한 개발/디자인 도구 성격의 기능이다.

**Independent Test**: 더미 페이지에서 모든 색상 토큰이 스케일별로 렌더링되는지, 테마 전환 시 색상이 바뀌는지 확인할 수 있다.

**Acceptance Scenarios**:

1. **Given** 로그인한 상태, **When** 더미 색상 미리보기 영역을 확인, **Then** primary, secondary, accent, muted 각각의 -50~-900 스케일 색상이 시각적으로 표시된다
2. **Given** 색상 미리보기가 표시된 상태, **When** 테마를 "spring"에서 "dark"로 변경, **Then** 모든 색상 스와치가 즉시 새 테마의 색상으로 변경된다

---

### Edge Cases

- 저장된 테마가 앱 업데이트로 삭제된 경우 → 기본 테마(light)로 폴백
- "system" 모드에서 OS가 prefers-color-scheme을 지원하지 않는 경우 → light 테마로 폴백
- 테마 전환 시 깜빡임(FOUC) → 초기 로드 시 저장된 테마를 즉시 적용하여 깜빡임 최소화
- 최초 방문 시 테마를 선택한 적 없는 경우 → "system"을 기본값으로 사용
- 동일 사용자가 여러 탭에서 접속 중 한 탭에서 테마를 변경한 경우 → 다른 탭에서는 새로고침 시 반영
- 서버 저장에 실패한 경우(네트워크 오류 등) → 로컬 스토리지 값 유지, 다음 테마 변경 또는 로그인 시 재동기화
- 서버와 로컬 스토리지의 테마가 충돌하는 경우 → 서버 값 우선, 로컬 스토리지 갱신
- 로그아웃 시 → 페이지가 기본 테마(system)로 돌아감. 재로그인 시 저장된 테마가 다시 적용됨

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: 시스템은 최소 5개의 내장 테마(light, dark, spring, afternoon, midnight)와 1개의 시스템 연동 옵션(system)을 제공해야 한다
- **FR-002**: 각 테마는 최소 4가지 기본 색상 계열(primary, secondary, accent, muted)을 포함하고, 각 계열은 -50~-900 스케일(10단계)을 가져야 한다
- **FR-003**: 각 테마는 용도별 특수 색상(background, foreground, card, card-foreground, popover, popover-foreground, border, input, ring, destructive)을 포함해야 한다
- **FR-004**: 테마 전환 시 페이지 전체의 색상이 즉시(새로고침 없이) 변경되어야 한다
- **FR-005**: "system" 옵션 선택 시 OS의 color scheme 설정을 감지하여 dark 또는 light를 자동 적용해야 한다
- **FR-006**: OS의 색상 모드 변경을 실시간으로 감지하여 "system" 모드일 때 자동 반영해야 한다
- **FR-007**: 사용자의 테마 선택은 로컬 스토리지(빠른 반응성)와 서버 측 사용자 설정(크로스 디바이스 동기화) 양쪽에 저장되어야 한다. 로컬 스토리지는 캐시 역할이며, 서버 설정이 source of truth이다
- **FR-007a**: 테마 변경 시 로컬 스토리지에 즉시 반영하고, 서버에는 비동기로 저장한다 (UI 차단 없음)
- **FR-007b**: 로그인 시 서버에 저장된 테마를 조회하여 로컬 스토리지와 동기화한다. 서버 값이 우선한다
- **FR-007c**: 서버 저장 실패 시 로컬 스토리지 값은 유지하되, 다음 기회에 재시도한다
- **FR-008**: 로그인 후 헤더 영역에 테마 선택 드롭다운이 표시되어야 한다
- **FR-009**: 코드에서 `bg-primary-200`, `text-secondary-600` 등의 형식으로 테마 색상을 사용할 수 있어야 한다. 기존 스케일 없는 토큰(`bg-primary` 등)은 특정 기본 스케일(예: -500)로 매핑하여 스케일 기반으로 통일한다
- **FR-010**: 테마 전환 시 색상 팔레트를 확인할 수 있는 임시 더미 요소가 제공되어야 한다
- **FR-011**: 초기 로드 시 저장된 테마를 즉시 적용하여 FOUC(Flash of Unstyled Content)를 방지해야 한다
- **FR-012**: 저장된 테마 값이 유효하지 않은 경우(삭제된 테마 등) 기본 테마로 안전하게 폴백해야 한다
- **FR-013**: 비로그인 상태의 페이지(로그인 페이지 등)는 항상 기본 테마(system)를 적용한다. 저장된 사용자 테마는 로그인 후에만 적용된다
- **FR-014**: 테마 전환 시 CSS transition(200~300ms)을 적용하여 색상이 부드럽게 전환되어야 한다

### Key Entities

- **Theme**: 고유 이름(slug), 표시 이름, 색상 토큰 세트로 구성된 시각적 스타일 정의. 기본 제공 테마는 light, dark, spring, afternoon, midnight
- **Color Token**: 색상 계열명(primary, secondary, accent, muted)과 스케일(-50~-900)의 조합으로 이루어진 디자인 토큰. 테마별로 다른 값을 가짐
- **Special Token**: background, foreground, card, border, input, ring, destructive 등 특정 UI 용도에 매핑되는 색상 토큰

## Assumptions

- 색상 팔레트의 실제 값은 사용자가 나중에 수정할 예정이므로, 초기에는 구분 가능한 임시 색상으로 채운다
- 테마 선택은 로컬 스토리지(캐시) + 서버 사용자 설정(source of truth) 이중 저장 방식을 사용한다
- "system" 모드에서 OS 설정은 dark/light 두 가지만 감지한다 (감성 테마로의 자동 전환은 없음)
- 기본 테마는 "system"이며, 최초 방문 시 OS 설정에 따라 dark 또는 light가 적용된다
- 기존 shadcn 스케일 없는 토큰은 스케일 기반으로 통일하며, 기존 코드의 마이그레이션이 필요하다
- 현재 프로젝트의 기존 CSS 변수 구조를 확장하는 방향으로 구현한다
- 더미 색상 미리보기 요소는 개발/확인 용도이며, 추후 제거하거나 별도 설정 페이지로 이동할 수 있다

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 사용자가 테마 드롭다운에서 원하는 테마를 2번의 클릭 이내로 변경할 수 있다
- **SC-002**: 테마 전환 시 색상 변경이 500ms 이내에 시각적으로 완료된다
- **SC-003**: 페이지 새로고침 후에도 이전에 선택한 테마가 100% 유지된다
- **SC-003a**: 다른 기기/브라우저에서 로그인해도 동일한 테마가 적용된다
- **SC-004**: "system" 모드에서 OS 설정 변경 시 1초 이내에 테마가 자동 전환된다
- **SC-005**: 5개 내장 테마 모두에서 primary, secondary, accent, muted 4개 색상 계열 × 10단계 스케일이 시각적으로 구분 가능하다
- **SC-006**: 초기 페이지 로드 시 테마 깜빡임(FOUC)이 사용자에게 인지되지 않는다
