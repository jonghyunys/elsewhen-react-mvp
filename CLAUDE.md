# 프로젝트: Elsewhen React MVP (스프린트 미션 6)

## 배경
미션 5에서 바닐라 HTML/CSS/JS로 만든 정적 랜딩페이지(별도 레포)가 있고,
이번엔 그 디자인을 이어받아 React 기반의 실제 작동하는 프론트엔드 MVP를 새로 만든다.
최종 목표는 스토리 체험 + 저장/이어하기 + 엔딩 갤러리 + 로그인 시뮬레이션,
4개 기능을 갖춘 앱이지만 오늘은 1단계만 진행한다.

## 오늘 할 일 (1단계: 프로젝트 세팅 + 디자인 토큰 이식)
1. Vite + React로 새 프로젝트를 초기화한다 (JavaScript, TypeScript 아님).
2. react-router-dom을 설치한다.
3. 폴더 구조를 다음과 같이 잡는다:
   src/
     components/   (Button, Card, Modal 등 재사용 컴포넌트)
     pages/         (Home, Story, Endings, Login)
     mock/          (노드 데이터 등 mock data)
     styles/        (전역 CSS, 디자인 토큰)
     App.jsx
     main.jsx
4. src/styles/tokens.css 파일을 만들고, 아래 디자인 토큰을 CSS 변수로 정의한다:
   - 배경: #0F0E17 (다크)
   - 강조색: #6366F1
   - 텍스트: #FFFFFE, 보조 텍스트: #A7A9BE
   - 폰트: Pretendard (CDN)
   - radius, 여백(spacing) 스케일도 변수로 정의해서 일관성 유지
5. App.jsx에 React Router의 기본 라우트 뼈대만 잡는다 (/ , /story , /endings , /login).
   각 페이지는 아직 빈 컴포넌트("Home 페이지입니다" 정도의 placeholder)로 둔다.
6. 기본 Button, Card 컴포넌트를 디자인 토큰을 사용해서 만든다 (기능 로직 없이 스타일만).

## 기술 제약
- React + Vite + React Router만 사용. 다른 UI 라이브러리(MUI 등) 금지.
- 폰트/CDN 외 외부 라이브러리 설치 금지.
- 접근성 기본 지키기: 시맨틱 태그, 버튼 focus 스타일 명시.

## 작업 규칙
- 파일을 만들거나 수정하기 전에 무엇을 할지 먼저 설명할 것.
- 오늘은 위 6개 항목까지만 진행하고, 스토리 로직/localStorage는 다음 세션에서 진행한다.
- 코드에 한글 주석을 달 것.
