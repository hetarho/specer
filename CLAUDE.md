# Product Context

Specky는 개인 개발자/바이브코더를 위한 **Product Value-Driven Spec Management Tool**이다.
전체 Product Spec은 `docs/product-spec.md`를 참조한다.

## 도메인 개념

- **Product Value**: 프로덕트가 사용자에게 제공하려는 상위 가치 목표 (User Story의 상위 개념)
- **User Story**: Actor가 얻고자 하는 가치를 "As a / I want / So that" 형식으로 서술
- **Element**: UI를 구성하는 요소(Page, Container, Form, Button, Input 등)의 트리 구조
- **Interaction Spec**: Gherkin으로 표현하기 어려운 세부 동작을 @element 참조와 함께 서술
- **Policy**: 프로덕트 전체에 적용되는 공통 정책(UX, 에러 처리, 접근성 등)
- **Actor**: User(개발자/기획자/바이브코더), AI Agent(스펙을 소비하여 코드 생성)

## 가치 계층 구조

```
Product Value
  └── User Story
        ├── As a / I want / So that (가치 문장)
        ├── Gherkin Scenario (Given/When/Then → e2e 테스트)
        └── Interaction Spec (@element 참조 → 세부 동작 서술)
```

## 핵심 워크플로우

```
Product Value 정의 → Element 생성 (AI 협업) → Element 다듬기
  → User Story 생성 (AI 협업) → Gherkin + Interaction Spec
    → Policy 정의 → 전체 Export → AI Agent 소비
```

---

# Project Rules

## Before Committing

- 커밋 전에 반드시 `pnpm lint`와 `pnpm format:check`를 실행하여 통과하는지 확인할 것
- lint 에러가 있으면 `pnpm lint:fix`로 수정하고, 포맷 문제가 있으면 `pnpm format`으로 수정한 후 커밋할 것

## Database Migration

- `packages/backend/src/infrastructure/db/schema.ts`를 수정한 후에는 반드시 `pnpm --filter backend db:generate && pnpm --filter backend db:migrate`를 실행할 것
- migration 없이 schema 변경을 커밋하지 말 것

## Active Technologies
- TypeScript 5.9.3 (001-multi-theme-system)
- PostgreSQL (via Drizzle ORM) + localStorage (클라이언트 캐시) (001-multi-theme-system)

## Recent Changes
- 001-multi-theme-system: Added TypeScript 5.9.3
