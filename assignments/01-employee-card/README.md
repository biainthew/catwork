# 과제 01 — 직원 프로필 카드

(주)냥냥상사 인사팀 요청으로 직원 프로필 카드 UI를 구현합니다. 이번 과제의 목표는 재사용 컴포넌트 하나를 props로 설계하는 것입니다.

- 피그마 시안: [CatWork — 퍼블리싱 연습 시안](https://www.figma.com/design/6q1m3FvyFBJpy26ZSFnFF1?node-id=1-2)
- 구현 위치: `src/assignments/01-employee-card/`
- 데이터: `src/data/employees.json`

## 요구사항

1. `EmployeeCard` 컴포넌트 1개를 만들고, 직원 4명을 모두 이 컴포넌트로 렌더
2. 직원 데이터의 props 타입(인터페이스)을 직접 정의
3. 근무 상태(`working` / `napping` / `out`)에 따라 뱃지 텍스트와 색상 분기
4. `isNew: true`인 직원에게만 NEW 뱃지 표시
5. 아바타는 `themeColor` 배경 원 안에 이름 첫 글자 표시
6. `skills` 배열을 태그 목록으로 렌더
7. 여백, 폰트 크기, 색상은 피그마 Dev Mode 값 기준으로 구현

## 제약

- 카드 하나를 통째로 하드코딩해 4벌 복사하는 방식 금지 (데이터 기반 렌더)
- 이 과제에서는 상태(`useState`)와 이벤트 불필요. 정적 UI만

## 완료 기준

- [ ] 직원 4명이 시안과 동일한 카드 그리드로 렌더
- [ ] 상태별 뱃지 3종이 각각 다른 스타일로 표시
- [ ] NEW 뱃지가 이올리브 사원에게만 표시
- [ ] props 타입 정의에 `any` 미사용
- [ ] `npm run build` 통과

## 생각해볼 점 (리뷰 때 논의)

- props를 `employee` 객체 하나로 받는 것과 필드별로 낱개로 받는 것의 차이
- 상태 값 → 뱃지 표기/색상 매핑을 JSX 분기문과 매핑 객체 중 무엇으로 처리할지
