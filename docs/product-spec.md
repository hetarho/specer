# Specky — Product Value-Driven Spec Management for Vibe Coders

## 프로젝트 개요

Specky는 개인 개발자와 바이브코더를 위한 **Product Value-Driven Spec Management Tool**이다.

대략적인 와이어프레임을 그렸거나, AI로 임시 프로토타입을 만들어봤거나, 머릿속에 원하는 모습이 있지만 그것을 **체계적인 요구사항 문서로 정리하는 방법을 모르는 사람들**을 위한 솔루션이다.

SDD(Spec-Driven Development) 철학을 따르되, 스크럼의 무거운 프로세스(스프린트, 회고, 포커 플래닝 등)는 제거하고, 핵심 개념인 **User Story**와 **Element**만 차용하여 개인 개발 워크플로우에 최적화한다.

### 핵심 철학

> "전달하는 형태는 언제든 바뀔 수 있어도, 사용자에게 제공하고자 하는 프로덕트의 가치는 변하지 않는다."

### 핵심 워크플로우

```
Product Value 정의
  → Element 생성 (AI 협업: Copy Prompt → 외부 AI → Import)
    → Element 다듬기
      → User Story 생성 (AI 협업: Copy Prompt → 외부 AI → Import)
        → Gherkin Scenario + Interaction Spec 작성
          → Policy 정의
            → 전체 Export (유기적으로 연결된 md 파일 세트)
              → AI Agent가 소비하여 코드/테스트 생성
```

### 도메인 개념

| 개념 | 설명 |
|------|------|
| **Product Value** | 프로덕트가 사용자에게 제공하려는 상위 가치 목표. User Story의 상위 개념. |
| **User Story** | 특정 Actor가 얻고자 하는 가치를 "As a / I want / So that" 형식으로 서술. |
| **Element** | UI를 구성하는 요소(Page, Container, Form, Button, Input 등)의 트리 구조. |
| **Interaction Spec** | Gherkin으로 표현하기 어려운 세부 동작, 조건, 예외를 @element 참조와 함께 서술. |
| **Policy** | 프로덕트 전체에 적용되는 공통 정책(UX, 에러 처리, 접근성 등). |
| **Actor** | 프로덕트를 사용하는 페르소나. |

### Actor

| Actor | 설명 |
|-------|------|
| **User** | 개인 프로젝트를 진행하는 개발자, 기획자, 바이브코더 |
| **AI Agent** | Export된 스펙을 소비하여 코드와 테스트를 생성하는 AI 도구 |

### 가치 계층 구조

```
Product Value
  └── User Story
        ├── As a / I want / So that (가치 문장)
        ├── Gherkin Scenario (Given/When/Then → e2e 테스트)
        └── Interaction Spec (@element 참조 → 세부 동작 서술)
```

---

## Product Values

| ID | Product Value | 설명 |
|----|-------|------|
| PV-01 | 내 프로덕트를 한 곳에서 정의할 수 있다 | 프로젝트, Product Value, Actor 등 프로덕트의 뼈대를 세우는 출발점 |
| PV-02 | AI와 협업해서 스펙 작성의 진입장벽을 없앤다 | Copy Prompt, Import를 통해 AI가 만든 결과물을 바로 흡수하는 루프 |
| PV-03 | UI 구조를 일관되게 정의하고 관리할 수 있다 | Element 트리, 속성, 글로벌 element를 통한 UI 명세의 단일 진실 공급원 |
| PV-04 | 사용자 가치 중심으로 요구사항을 빈틈없이 서술할 수 있다 | User Story, Gherkin, Interaction Spec을 통한 밀도 있는 스펙 작성 |
| PV-05 | 모든 스펙이 유기적으로 연결되어 빈틈을 스스로 드러낸다 | Element ↔ Story 양방향 추적, 고아 항목 식별 |
| PV-06 | 프로덕트 공통 규칙을 한 곳에서 관리할 수 있다 | Policy 작성 및 관리 |
| PV-07 | AI 에이전트가 바로 소비할 수 있는 밀도 있는 스펙을 생산한다 | 전체 Export, 유기적 참조, AI Agent 파싱 |
| PV-08 | 스프린트 없이도 내 진행 상황을 파악할 수 있다 | 경량 상태 관리, 대시보드 |
| PV-09 | 스펙이 코드와 함께 살아있는 단일 진실 공급원이 된다 | GitHub 연동, 자동 커밋 |

---

## User Stories

### PV-01. 내 프로덕트를 한 곳에서 정의할 수 있다

#### US-01. 프로젝트 생성

- **As a** User
- **I want to** 새 프로젝트를 만들고 이름과 간단한 설명을 작성할 수 있다
- **So that** 내 프로덕트의 모든 정보(element, user story, policy)를 한 곳에서 관리할 수 있다

#### US-02. Product Value 정의

- **As a** User
- **I want to** 프로젝트에 Product Value(상위 가치 목표)를 정의할 수 있다
- **So that** user story를 작성하기 전에 이 프로덕트가 사용자에게 제공하려는 핵심 가치들을 먼저 선언할 수 있다

#### US-03. Actor 정의

- **As a** User
- **I want to** 내 프로덕트를 사용할 Actor(페르소나)를 정의할 수 있다
- **So that** 모든 user story가 실제 사용자 관점에 기반하게 된다

---

### PV-02. AI와 협업해서 스펙 작성의 진입장벽을 없앤다

#### US-04. Element Copy Prompt

- **As a** User
- **I want to** Element 관리 페이지에서 "Copy Prompt" 버튼을 누르면 element 생성용 프롬프트가 클립보드에 복사된다
- **So that** 외부 AI 도구에 와이어프레임과 함께 바로 붙여넣어 element 구조를 처음부터 수작업으로 정의하지 않아도 된다

#### US-05. Element Import

- **As a** User
- **I want to** AI가 생성한 md 파일 또는 텍스트를 Import하면 element 트리가 자동으로 생성된다
- **So that** 복사-붙여넣기 한 번으로 전체 UI 구조를 프로덕트에 반영할 수 있다

#### US-11. User Story Copy Prompt

- **As a** User
- **I want to** User Story 페이지에서 "Copy Prompt" 버튼을 누르면 현재 element 트리와 Product Value 정보가 포함된 user story 생성용 프롬프트가 클립보드에 복사된다
- **So that** 외부 AI 도구에 바로 붙여넣어 가치 중심의 story를 처음부터 수작업으로 작성하지 않아도 된다

#### US-12. User Story Import

- **As a** User
- **I want to** AI가 생성한 user story md 파일을 Import하면 user story가 자동으로 생성된다
- **So that** AI가 구조화해준 story를 즉시 프로덕트에 반영할 수 있다

---

### PV-03. UI 구조를 일관되게 정의하고 관리할 수 있다

#### US-07. Element 트리 조회 및 구조 수정

- **As a** User
- **I want to** Element를 트리 구조로 조회하고 계층을 수정할 수 있다
- **So that** AI가 생성한 초기 구조를 내 의도에 맞게 다듬을 수 있다

#### US-08. Element 속성 지정

- **As a** User
- **I want to** 각 element에 속성(라벨, 타입, 유효성 검사 규칙, 에러 메시지, 상태 등)을 지정할 수 있다
- **So that** UI 명세가 구현에 충분할 만큼 구체적이 된다

#### US-09. 글로벌 Element

- **As a** User
- **I want to** 재사용 가능한 글로벌 element를 정의하고 여러 페이지에서 참조할 수 있다
- **So that** 동일한 컴포넌트를 중복 정의하지 않고 일관성을 유지할 수 있다

#### US-10. Element CRUD

- **As a** User
- **I want to** Element를 추가, 수정, 삭제할 수 있다
- **So that** 프로덕트가 진화함에 따라 UI 구조도 함께 업데이트할 수 있다

---

### PV-04. 사용자 가치 중심으로 요구사항을 빈틈없이 서술할 수 있다

#### US-14. User Story 가치 문장 작성

- **As a** User
- **I want to** 각 user story에 "As a / I want / So that" 형식의 핵심 가치 문장을 작성할 수 있다
- **So that** 항상 사용자 가치를 중심에 두고 개발 방향을 잡을 수 있다

#### US-15. User Story ↔ Product Value 연결

- **As a** User
- **I want to** 각 user story를 특정 Product Value에 연결할 수 있다
- **So that** 모든 story가 어떤 큰 가치에 기여하는지 맥락을 잃지 않는다

#### US-16. Gherkin Scenario 작성

- **As a** User
- **I want to** 각 user story의 시나리오를 Gherkin 문법(Given/When/Then)으로 작성할 수 있다
- **So that** 시나리오가 e2e 테스트 코드로 직접 변환 가능한 형태가 된다

#### US-17. Interaction Spec — @element 참조

- **As a** User
- **I want to** 각 user story에 Interaction Spec을 작성할 때 @태그로 element를 참조할 수 있다
- **So that** "어떤 element에서 어떤 상호작용을 하면 어떻게 되는지"를 명확히 서술하면서 element와의 연결이 자동으로 생긴다

#### US-18. Interaction Spec — 세부 동작 서술

- **As a** User
- **I want to** Interaction Spec에서 Gherkin으로 표현하기 어려운 모든 세부 동작, 조건, 예외를 서술할 수 있다
- **So that** user story 하나만 봐도 개발에 필요한 모든 정보를 얻을 수 있다

#### US-19. User Story 우선순위

- **As a** User
- **I want to** user story의 우선순위를 간단하게 정렬할 수 있다
- **So that** 다음에 무엇을 만들어야 할지 항상 명확하게 알 수 있다

---

### PV-05. 모든 스펙이 유기적으로 연결되어 빈틈을 스스로 드러낸다

#### US-20. Element ↔ Story 양방향 추적

- **As a** User
- **I want to** Interaction Spec에서 @태그로 참조된 element 연결을 자동으로 추적할 수 있다
- **So that** 특정 element가 어떤 story에 영향을 받는지, 특정 story가 어떤 element를 건드리는지 양방향으로 파악할 수 있다

#### US-21. 고아(Orphan) 항목 식별

- **As a** User
- **I want to** story 없는 element나 element 없는 story 같은 고아(orphan) 항목을 식별할 수 있다
- **So that** 스펙의 빈틈을 발견하고 보완할 수 있다

---

### PV-06. 프로덕트 공통 규칙을 한 곳에서 관리할 수 있다

#### US-22. Policy 작성

- **As a** User
- **I want to** 프로덕트 전체에 적용되는 정책(UX 정책, 에러 처리 정책, 접근성 정책 등)을 작성할 수 있다
- **So that** 개별 story에 반복 서술하지 않아도 되는 공통 규칙을 한 곳에서 관리할 수 있다

#### US-23. Policy Export

- **As a** User
- **I want to** Policy를 md 파일로 Export할 수 있다
- **So that** 정책 문서를 AI 에이전트나 협업자에게 전달할 수 있다

---

### PV-07. AI 에이전트가 바로 소비할 수 있는 밀도 있는 스펙을 생산한다

#### US-06. Element Export

- **As a** User
- **I want to** Element 트리를 md 파일로 Export할 수 있다
- **So that** 이 파일을 기반으로 컴포넌트 테스트(Storybook 등)를 생성하거나 다른 도구에서 활용할 수 있다

#### US-13. User Story Export

- **As a** User
- **I want to** User Story를 md 파일로 Export할 수 있다
- **So that** 이 파일을 기반으로 e2e 테스트 코드를 생성하거나 외부 도구에서 활용할 수 있다

#### US-24. 전체 Export

- **As a** User
- **I want to** 프로덕트 전체를 한번에 Export하면 element, user story(Gherkin + Interaction Spec), policy가 모두 md 파일로 추출된다
- **So that** 하나의 완결된 스펙 문서 세트를 얻을 수 있다

#### US-25. 유기적 참조 연결

- **As a** User
- **I want to** Export된 파일들이 서로를 @참조나 링크로 유기적으로 연결하고 있다
- **So that** AI 에이전트가 파일 간 관계를 따라가며 밀도 있는 맥락을 가지고 코드를 생성할 수 있다

#### US-28. AI Agent — Element 파싱

- **As an** AI Agent
- **I want to** Export된 element 파일에서 트리 구조, 속성, 에러 정의를 구조화된 형태로 파싱할 수 있다
- **So that** 추측 없이 명세대로 UI 컴포넌트를 구현할 수 있다

#### US-29. AI Agent — Gherkin 파싱

- **As an** AI Agent
- **I want to** Export된 user story 파일에서 Gherkin 시나리오를 파싱할 수 있다
- **So that** e2e 테스트 코드를 자동 생성할 수 있다

#### US-30. AI Agent — Interaction Spec 파싱

- **As an** AI Agent
- **I want to** Interaction Spec의 @element 참조를 통해 story와 element 간 관계를 파악할 수 있다
- **So that** 특정 story를 구현할 때 관련 element의 속성과 동작을 정확히 반영할 수 있다

#### US-31. AI Agent — Policy 인식

- **As an** AI Agent
- **I want to** Export된 policy 파일을 전체 구현의 공통 제약조건으로 인식할 수 있다
- **So that** 개별 story에 명시되지 않은 정책도 일관되게 적용할 수 있다

#### US-32. AI Agent — 스펙 불충분 식별

- **As an** AI Agent
- **I want to** 스펙에서 정의가 불충분한 부분(속성 미지정 element, Gherkin 없는 story 등)을 식별할 수 있다
- **So that** User에게 보완이 필요한 지점을 구체적으로 알려줄 수 있다

---

### PV-08. 스프린트 없이도 내 진행 상황을 파악할 수 있다

#### US-26. User Story 상태 관리

- **As a** User
- **I want to** 각 user story에 간단한 상태(아이디어 → 명세 완료 → 구현 중 → 완료)를 부여할 수 있다
- **So that** 스프린트 없이도 내 진행 상황을 추적할 수 있다

#### US-27. 진행률 대시보드

- **As a** User
- **I want to** 대시보드에서 전체 프로젝트 진행률과 상태별 story 분포를 볼 수 있다
- **So that** 프로덕트가 얼마나 진행됐는지 한눈에 체감할 수 있다

---

### PV-09. 스펙이 코드와 함께 살아있는 단일 진실 공급원이 된다

#### US-33. GitHub Push

- **As a** User
- **I want to** 전체 Export 결과를 GitHub 레포지토리에 바로 Push할 수 있다
- **So that** 스펙 문서가 코드와 같은 곳에서 버전 관리되며 항상 단일 진실 공급원 역할을 한다

#### US-34. GitHub 자동 커밋

- **As a** User
- **I want to** 스펙이 변경될 때마다 자동으로 GitHub에 커밋되게 설정할 수 있다
- **So that** 수동 Export 없이도 레포지토리의 스펙이 항상 최신 상태를 유지한다

---

## 요약

| 구분 | 수량 |
|------|------|
| Product Values | 9개 |
| User Stories (User) | 27개 |
| User Stories (AI Agent) | 5개 |
| **총 User Stories** | **32개** |
