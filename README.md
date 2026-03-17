# Specer

User Story 기반으로 서비스 스펙 문서 작성을 도와주는 도구입니다.

## 기술 스택

| 영역 | 기술 |
|------|------|
| **Frontend** | React 19, TypeScript 5.9, Vite 7 |
| **UI** | shadcn/ui, Tailwind CSS v4 |
| **Routing** | TanStack Router (file-based routing) |
| **Data Fetching** | TanStack Query |
| **Form** | React Hook Form + Zod resolver |
| **Virtualization** | TanStack Virtual |
| **Backend** | Express 5, TypeScript |
| **Database** | PostgreSQL 16 (로컬) → Supabase (추후) |
| **ORM** | Drizzle ORM |
| **Validation** | Zod (shared 패키지로 FE/BE 공유) |
| **Architecture** | Backend: Clean Architecture / DDD, Frontend: FSD |

## 타입 안전한 API 흐름

```
shared/schemas (Zod)  ← 단일 소스 of truth
    ↓                      ↓
Backend (validation)   Frontend (form + query)
```

- `packages/shared` — Zod 스키마로 API 요청/응답 타입을 정의
- **Backend** — shared 스키마로 요청 body를 `safeParse`하여 validation
- **Frontend** — shared 스키마를 `react-hook-form`의 `zodResolver`에 연결, TanStack Query에서 응답 타입 활용

## 시작하기

### 사전 준비

- Node.js 20+
- pnpm 10+
- Docker

### 실행

```bash
# PostgreSQL 컨테이너 시작
docker compose up -d

# DB 초기화 + 시드 + 개발 서버 실행
pnpm dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:3000

### 테스트 계정

| 아이디 | 비밀번호 | 닉네임 |
|--------|----------|--------|
| admin | password123 | 관리자 |
| user1 | password123 | 사용자1 |
| user2 | password123 | 사용자2 |

## 프로젝트 구조

```
specer/
├── packages/
│   ├── shared/            # Zod 스키마 기반 API 계약 (FE/BE 공유)
│   │   └── src/
│   │       └── schemas/          # user, auth, common 스키마
│   ├── backend/           # Express API 서버
│   │   └── src/
│   │       ├── domain/           # 엔티티, 리포지토리 인터페이스
│   │       ├── application/      # Use Cases
│   │       ├── infrastructure/   # DB, 리포지토리 구현
│   │       └── presentation/     # 라우트, 미들웨어
│   └── frontend/          # React SPA
│       └── src/
│           ├── routes/           # TanStack Router (file-based)
│           ├── pages/            # 페이지 컴포넌트
│           ├── components/ui/    # shadcn/ui 컴포넌트
│           └── lib/              # API 클라이언트, Query 옵션
├── docker-compose.yml
└── pnpm-workspace.yaml
```

## 스크립트

| 명령어 | 설명 |
|--------|------|
| `pnpm dev` | DB 초기화 + 시드 + 전체 실행 |
| `pnpm dev:frontend` | 프론트엔드만 실행 |
| `pnpm dev:backend` | 백엔드만 실행 |
| `pnpm db:setup` | DB 리셋 + 마이그레이션 + 시드 |
