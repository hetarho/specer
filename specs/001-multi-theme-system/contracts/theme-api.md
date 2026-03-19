# API Contract: Theme Settings

**Feature**: 001-multi-theme-system
**Date**: 2026-03-19

## Shared Schema (packages/shared)

### Theme Slug Enum

```typescript
// packages/shared/src/schemas/theme.ts
const themeSlugSchema = z.enum([
  "light", "dark", "spring", "afternoon", "midnight", "system"
]);
type ThemeSlug = z.infer<typeof themeSlugSchema>;
```

### User Settings Schema

```typescript
// packages/shared/src/schemas/user-settings.ts
const userSettingsSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  theme: themeSlugSchema,
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
type UserSettings = z.infer<typeof userSettingsSchema>;

const updateThemeRequestSchema = z.object({
  theme: themeSlugSchema,
});
type UpdateThemeRequest = z.infer<typeof updateThemeRequestSchema>;

const getUserSettingsResponseSchema = userSettingsSchema;
type GetUserSettingsResponse = z.infer<typeof getUserSettingsResponseSchema>;

const updateThemeResponseSchema = userSettingsSchema;
type UpdateThemeResponse = z.infer<typeof updateThemeResponseSchema>;
```

---

## Endpoints

### GET /user-settings

사용자의 현재 설정을 조회한다.

**Auth**: Required (Bearer token)

**Response 200**:
```json
{
  "id": "uuid",
  "userId": "uuid",
  "theme": "spring",
  "createdAt": "2026-03-19T00:00:00.000Z",
  "updatedAt": "2026-03-19T00:00:00.000Z"
}
```

**Response 401**: 인증 실패
```json
{ "error": "인증이 필요합니다" }
```

**Response 404**: 설정 레코드 없음 (최초 조회 시 자동 생성 후 반환)
- 실제로는 404를 반환하지 않음
- 설정이 없으면 기본값(`theme: "system"`)으로 자동 생성 후 200 반환

---

### PATCH /user-settings/theme

사용자의 테마 설정을 변경한다.

**Auth**: Required (Bearer token)

**Request Body** (validated by `updateThemeRequestSchema`):
```json
{
  "theme": "afternoon"
}
```

**Response 200**:
```json
{
  "id": "uuid",
  "userId": "uuid",
  "theme": "afternoon",
  "createdAt": "2026-03-19T00:00:00.000Z",
  "updatedAt": "2026-03-19T12:00:00.000Z"
}
```

**Response 400**: 유효하지 않은 테마 slug
```json
{ "error": "유효하지 않은 테마입니다" }
```

**Response 401**: 인증 실패
```json
{ "error": "인증이 필요합니다" }
```

---

## Error Handling

| Scenario | HTTP Status | Response |
|----------|------------|----------|
| 인증 토큰 없음/만료 | 401 | `{ "error": "인증이 필요합니다" }` |
| 유효하지 않은 테마 slug | 400 | `{ "error": "유효하지 않은 테마입니다" }` |
| 서버 내부 오류 | 500 | `{ "error": "서버 오류가 발생했습니다" }` |

## Client-Side Behavior

### 로그인 시 동기화 흐름

```
1. POST /auth/login → 토큰 수신
2. GET /user-settings → 서버 테마 조회
3. localStorage에 서버 테마 저장
4. next-themes에 테마 적용
```

### 테마 변경 시 흐름

```
1. 사용자가 드롭다운에서 테마 선택
2. next-themes로 즉시 적용 (localStorage 자동 저장)
3. PATCH /user-settings/theme 비동기 호출
   ├── 성공: 완료 (UI 변화 없음)
   └── 실패: 로컬 테마 유지, 재시도 없음 (다음 변경 시 자연스럽게 동기화)
```
