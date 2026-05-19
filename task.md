# 전화번호 관리 시스템 구현 Task List

> PRD(`prd.md`) 기반 구현 작업 목록입니다. 각 단계별로 순서대로 진행합니다.

---

## Phase 1. Supabase 설정

### 1.1 Supabase 프로젝트 생성
- [ ] [supabase.com](https://supabase.com) 접속 후 새 프로젝트 생성
- [ ] 프로젝트 이름: `phonebook` (또는 임의)
- [ ] 리전 선택 (예: Northeast Asia - Seoul)
- [ ] 데이터베이스 비밀번호 설정 및 저장

### 1.2 `contacts` 테이블 생성
- [ ] Supabase Dashboard → SQL Editor에서 아래 SQL 실행
```sql
create extension if not exists "uuid-ossp";

create table contacts (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  phone text not null,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);
```

### 1.3 RLS(Row Level Security) 정책 설정
- [ ] `contacts` 테이블에 RLS 활성화
- [ ] anon 키로 모든 CRUD 작업 허용 정책 추가
```sql
alter table contacts enable row level security;

create policy "Allow all access to anon"
on contacts
for all
to anon
using (true)
with check (true);
```

### 1.4 API 키 확인
- [ ] Project Settings → API 메뉴에서 아래 값 복사
  - `Project URL`
  - `anon public key`

---

## Phase 2. Next.js 프로젝트 초기화

### 2.1 프로젝트 생성
- [ ] 작업 디렉토리에서 Next.js 프로젝트 생성
```bash
npx create-next-app@latest . --typescript --eslint --app --tailwind
```

### 2.2 Supabase 클라이언트 패키지 설치
- [ ] Supabase JS SDK 설치
```bash
npm install @supabase/supabase-js
```

### 2.3 환경 변수 설정
- [ ] 프로젝트 루트에 `.env.local` 파일 생성
```
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```
- [ ] `.gitignore`에 `.env.local` 포함 확인

### 2.4 Supabase 클라이언트 모듈 작성
- [ ] `lib/supabase.ts` 파일 생성
```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

---

## Phase 3. 타입 정의 및 데이터 계층

### 3.1 Contact 타입 정의
- [ ] `types/contact.ts` 생성
```typescript
export interface Contact {
  id: string;
  name: string;
  phone: string;
  created_at: string;
  updated_at: string;
}
```

### 3.2 데이터 API 함수 작성
- [ ] `lib/contacts.ts`에 CRUD 함수 작성
  - [ ] `getContacts()` - 전체 조회 (최신순 정렬)
  - [ ] `createContact(name, phone)` - 등록
  - [ ] `updateContact(id, name, phone)` - 수정
  - [ ] `deleteContact(id)` - 삭제

---

## Phase 4. UI 구현 - 조회/등록

### 4.1 메인 페이지 레이아웃
- [ ] `app/page.tsx`에 기본 레이아웃 작성
  - [ ] 페이지 제목: "전화번호부"
  - [ ] 등록 폼 영역
  - [ ] 목록 영역

### 4.2 전화번호 등록 폼 컴포넌트
- [ ] `components/ContactForm.tsx` 생성
  - [ ] 이름 입력 input
  - [ ] 전화번호 입력 input
  - [ ] 등록 버튼
  - [ ] 입력값 검증 (이름 필수, 전화번호 형식)
  - [ ] 등록 후 폼 초기화 및 목록 새로고침

### 4.3 전화번호 목록 컴포넌트
- [ ] `components/ContactList.tsx` 생성
  - [ ] 테이블 형태로 이름/전화번호 표시
  - [ ] 각 행에 수정/삭제 버튼 배치
  - [ ] 데이터 없음 상태 처리

---

## Phase 5. UI 구현 - 수정/삭제

### 5.1 수정 기능
- [ ] `components/ContactItem.tsx` 생성 (또는 ContactList 내부)
  - [ ] 수정 버튼 클릭 시 인라인 편집 모드 전환
  - [ ] 이름/전화번호 input으로 변환
  - [ ] 저장 / 취소 버튼 제공
  - [ ] 저장 시 `updateContact` 호출 후 목록 갱신

### 5.2 삭제 기능
- [ ] 삭제 버튼 클릭 시 `window.confirm()`으로 확인
- [ ] 확인 시 `deleteContact` 호출 후 목록에서 제거

---

## Phase 6. 에러 처리 및 UX 개선

### 6.1 에러 처리
- [ ] 네트워크/DB 오류 시 사용자 알림 (alert 또는 toast)
- [ ] 입력 검증 실패 시 인라인 메시지 표시

### 6.2 로딩 상태
- [ ] 목록 로딩 중 표시
- [ ] 등록/수정/삭제 진행 중 버튼 비활성화

### 6.3 반응형 디자인
- [ ] Tailwind로 모바일 / 데스크탑 반응형 스타일 적용
- [ ] 모바일에서 테이블이 잘 보이도록 조정

---

## Phase 7. 배포

### 7.1 GitHub 저장소 생성
- [ ] Git 초기화 및 첫 커밋
```bash
git init
git add .
git commit -m "Initial commit"
```
- [ ] GitHub에 새 저장소 생성 후 push

### 7.2 Vercel 배포
- [ ] [vercel.com](https://vercel.com) 접속 후 GitHub 저장소 연결
- [ ] 환경 변수 등록
  - [ ] `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] Deploy 클릭

### 7.3 동작 확인
- [ ] 배포된 URL에서 CRUD 기능 정상 작동 확인
- [ ] 모바일 환경에서 확인

---

## Phase 8. 최종 점검

- [ ] 전화번호 등록 → 목록 반영 확인
- [ ] 전화번호 수정 → 변경 사항 반영 확인
- [ ] 전화번호 삭제 → 확인 메시지 및 목록 제거 확인
- [ ] 새로고침 후 데이터 유지 확인
- [ ] README.md 작성 (프로젝트 소개, 실행 방법)

---

## 산출물 요약

| 파일/리소스 | 설명 |
|------------|------|
| `lib/supabase.ts` | Supabase 클라이언트 |
| `lib/contacts.ts` | CRUD API 함수 |
| `types/contact.ts` | Contact 타입 정의 |
| `app/page.tsx` | 메인 페이지 |
| `components/ContactForm.tsx` | 등록 폼 |
| `components/ContactList.tsx` | 목록 표시 |
| `components/ContactItem.tsx` | 개별 항목 (수정/삭제) |
| `.env.local` | 환경 변수 |
| Supabase `contacts` 테이블 | 데이터 저장소 |
| Vercel 배포 URL | 운영 환경 |
