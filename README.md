# Specer

User Story 기반으로 서비스 스펙 문서 작성을 도와주는 도구입니다.

## 기술 스택

| 영역 | 기술 |
|------|------|
| Frontend | React, TypeScript, Vite |
| Backend | Express, TypeScript |
| Database | PostgreSQL (로컬) → Supabase (추후) |
| ORM | Drizzle ORM |
| Architecture | Backend: Clean Architecture / DDD, Frontend: FSD |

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
│   ├── backend/          # Express API 서버
│   │   └── src/
│   │       ├── domain/           # 엔티티, 리포지토리 인터페이스
│   │       ├── application/      # Use Cases
│   │       ├── infrastructure/   # DB, 리포지토리 구현
│   │       └── presentation/     # 라우트, 미들웨어
│   ├── frontend/         # React SPA
│   │   └── src/
│   │       ├── pages/
│   │       └── shared/
│   └── shared/           # 공유 타입/유틸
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
