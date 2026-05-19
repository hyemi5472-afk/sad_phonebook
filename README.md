# 전화번호부 (Sad Phonebook)

웹 기반 전화번호 관리 시스템. Next.js + Supabase + Vercel 스택.

## 기능

- 전화번호 등록 / 조회 / 수정 / 삭제 (CRUD)
- 로그인 불필요 (공용 전화번호부)
- 반응형 UI (모바일/데스크탑)

## 사전 준비

### 1. Node.js 설치
Node.js 18 이상이 필요합니다. [공식 사이트](https://nodejs.org/)에서 설치하거나 다음 명령으로 설치하세요.

```bash
# macOS (Homebrew)
brew install node
```

### 2. Supabase 프로젝트 설정

1. [supabase.com](https://supabase.com)에서 새 프로젝트 생성
2. SQL Editor에서 아래 SQL 실행:

```sql
create extension if not exists "uuid-ossp";

create table contacts (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  phone text not null,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

alter table contacts enable row level security;

create policy "Allow all access to anon"
on contacts
for all
to anon
using (true)
with check (true);
```

3. Project Settings → API에서 `Project URL`과 `anon public key` 복사

### 3. 환경 변수 설정

`.env.local.example`을 `.env.local`로 복사하고 값을 채워넣습니다.

```bash
cp .env.local.example .env.local
```

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
```

## 개발 서버 실행

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속.

## 빌드 및 프로덕션 실행

```bash
npm run build
npm start
```

## Vercel 배포

1. GitHub 저장소에 push
2. [vercel.com](https://vercel.com)에서 저장소 import
3. 환경 변수 `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` 등록
4. Deploy

## 프로젝트 구조

```
src/
├── app/
│   ├── layout.tsx       # 루트 레이아웃
│   ├── page.tsx         # 메인 페이지
│   └── globals.css      # 전역 스타일
├── components/
│   ├── ContactForm.tsx  # 등록 폼
│   ├── ContactList.tsx  # 목록 표시
│   └── ContactItem.tsx  # 항목 (수정/삭제)
├── lib/
│   ├── supabase.ts      # Supabase 클라이언트
│   └── contacts.ts      # CRUD API
└── types/
    └── contact.ts       # 타입 정의
```
