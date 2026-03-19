# Data Model: Multi-Theme System

**Feature**: 001-multi-theme-system
**Date**: 2026-03-19

## Entities

### UserSettings

사용자별 환경 설정을 저장하는 엔티티. 현재는 테마만 포함하지만 추후 다른 설정 확장 가능.

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| id | UUID | PK, auto-generated | 설정 레코드 고유 ID |
| userId | UUID | FK → users.id, UNIQUE, NOT NULL | 사용자 참조 (1:1 관계) |
| theme | string(20) | NOT NULL, DEFAULT 'system' | 선택된 테마 slug |
| createdAt | timestamp | NOT NULL, DEFAULT now() | 생성 시각 |
| updatedAt | timestamp | NOT NULL, DEFAULT now() | 마지막 수정 시각 |

**Validation Rules**:
- `theme`는 유효한 테마 slug만 허용: `'light' | 'dark' | 'spring' | 'afternoon' | 'midnight' | 'system'`
- `userId`는 users 테이블에 존재하는 값이어야 함 (FK constraint)
- 사용자당 1개의 설정 레코드만 존재 (UNIQUE constraint on userId)

**Relationships**:
- `UserSettings` 1:1 `User` (userId FK)
- User 삭제 시 UserSettings도 CASCADE 삭제

### Theme (Value Object — DB 저장 안 함)

프론트엔드에서 사용하는 테마 정의. 코드 내 상수로 관리.

| Field | Type | Description |
|-------|------|-------------|
| slug | string | 고유 식별자 (예: 'spring') |
| label | string | 표시 이름 (예: '봄') |
| colorTokens | Record | CSS 변수 이름 → oklch 값 매핑 |

**Built-in Themes**: light, dark, spring, afternoon, midnight

### ColorToken (Value Object — DB 저장 안 함)

각 테마의 색상을 구성하는 디자인 토큰.

**기본 색상 계열** (각 -50 ~ -900, 10단계):
- primary
- secondary
- accent
- muted

**특수 토큰** (단일 값):
- background, foreground
- card, card-foreground
- popover, popover-foreground
- border, input, ring
- destructive

## State Transitions

### UserSettings.theme

```
[최초 가입] → 'system' (기본값)
     ↓
[사용자 선택] → 'light' | 'dark' | 'spring' | 'afternoon' | 'midnight' | 'system'
     ↓
[앱 업데이트로 테마 삭제] → 'light' (폴백)
```

### 테마 적용 흐름 (클라이언트)

```
[비로그인] → system (OS 감지 → light/dark)
     ↓
[로그인] → 서버에서 설정 조회
     ├── 서버 값 있음 → 서버 테마 적용 + localStorage 갱신
     └── 서버 값 없음 → 'system' 유지, 서버에 기본값 저장
     ↓
[테마 변경] → localStorage 즉시 반영 + 서버 비동기 저장
     ↓
[로그아웃] → system으로 리셋, localStorage 클리어
```

## DB Migration

```sql
CREATE TABLE user_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  theme VARCHAR(20) NOT NULL DEFAULT 'system',
  created_at TIMESTAMP NOT NULL DEFAULT now(),
  updated_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE INDEX idx_user_settings_user_id ON user_settings(user_id);
```
