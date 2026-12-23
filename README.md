# TaxTask - 세무 신고 일정 관리

배포 주소: https://taxtask.vercel.app



세무 신고 업무를 등록하고 신고기한과 진행 상태를 관리하는 React SPA입니다.

연습용 프로젝트이며 모든 데이터는 가상입니다.



\## 주요 기능

\- 업무 등록, 조회, 수정, 삭제

\- 고객명 검색, 세목·상태 필터

\- 필수값 검증, 제출 중 표시, 저장·삭제 알림

\- 로딩·에러·빈 상태 표시



\## 기술 스택

React, Vite, React Router, Supabase, Vercel



\## 실행 방법

Node.js 20.19 이상 또는 22.12 이상이 필요합니다.



```

git clone https://github.com/manbok2028/taxtask.git

cd taxtask

npm install

```



`.env.example`을 복사해 `.env`를 만들고 값을 입력합니다.



```

VITE_SUPABASE_URL=프로젝트 주소

VITE_SUPABASE_PUBLISHABLE_KEY=공개 키

```



Supabase에 `tasks` 테이블이 필요합니다.

(id, title, client\_name, tax\_type, due\_date, status, memo, created\_at)



```

npm run dev

```



\## 페이지

| 경로 | 화면 |

|---|---|

| / | 대시보드 |

| /tasks | 업무 목록 |

| /tasks/new | 업무 등록 |

| /tasks/:id | 업무 상세 |

| /tasks/:id/edit | 업무 수정 |

| 그 외 | Not Found |



\## 구조와 데이터 흐름

\- pages: 주소별 화면

\- components: ui(공통 부품), tasks(업무 부품), layout(공통 틀)

\- hooks: useTasks(목록), useTask(상세)

\- lib: Supabase 연결, CRUD 요청, 입력값 검증



서버 데이터는 커스텀 훅에서, 입력값은 TaskForm에서, 필터 조건은 목록 화면에서 상태로 관리합니다.

화면 진입 → useEffect로 요청 → 상태 변경 → 다시 렌더링 순서로 동작합니다.



\## 주의

로그인 기능이 없는 데모이므로 실제 고객 정보를 입력하지 마세요.

