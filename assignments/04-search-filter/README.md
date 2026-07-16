# 과제 04 — 직원 검색과 필터

(주)냥냥상사 직원이 늘어나면서 인사팀이 **이름으로 검색하고 상태로 걸러보고** 싶어 합니다. 이번 과제의 목표는 **controlled input**을 다루고, 화면에 보여줄 목록을 **state에 저장하지 않고 계산(파생 상태)**으로 뽑아내는 감을 잡는 것입니다.

- 피그마 시안: [CatWork — 과제 04 (검색·필터)](https://www.figma.com/design/6q1m3FvyFBJpy26ZSFnFF1?node-id=28-3) — ① 검색+필터 적용 상태 / ② 검색 결과 없음(빈 상태) 두 가지를 담은 시안
- 구현 위치: `src/assignments/04-search-filter/`
- 데이터: `src/data/employees.json`
- 과제 02/03의 `EmployeeCard`는 그대로 재사용

## 요구사항

### A. 이름 검색 (controlled input)
1. 텍스트 입력창을 만들고, 입력값을 `useState`로 관리하는 **controlled input**으로 구현 (`value` + `onChange` 둘 다 연결)
2. 입력한 글자가 이름에 포함된 직원만 표시 (부분 일치, 대소문자 무시 권장)
3. 입력창 옆/안에 **지우기(clear) 버튼** — 누르면 검색어 비움

### B. 상태 필터
4. 근무 상태(`working` / `napping` / `out`) 필터를 만든다 — 버튼 그룹이든 셀렉트든 자유
5. "전체" 옵션 포함, 선택된 상태의 직원만 표시
6. 상태 표기(한글)·색상은 03에서 만든 매핑 재사용

### C. 검색 + 필터 조합
7. 검색어와 상태 필터가 **동시에** 적용되어야 한다 (둘 다 만족하는 직원만)
8. 조건에 맞는 직원이 **0명일 때** "검색 결과가 없어요" 같은 안내(빈 상태) 표시
9. 현재 보이는 인원 수 표시 (예: `표시 중 2명 / 전체 4명`)

## 제약 (이번 과제의 핵심)

- **보여줄 목록을 `useState`에 저장하지 말 것.** state는 "검색어"와 "선택된 상태" **원본 입력만** 갖고, 화면에 뿌릴 목록은 매 렌더마다 원본 배열에서 **계산**한다
  - ❌ `const [filtered, setFiltered] = useState([])` + `onChange`에서 `setFiltered(...)`
  - ✅ `const visible = employees.filter(조건)` — `return` 위에서 계산
- input은 반드시 controlled (value를 state에 묶기). `defaultValue`나 ref로 값 읽어오는 방식 금지
- 필터 로직을 JSX 안에 인라인으로 쑤셔넣지 말고 `return` 위에서 변수로 정리
- 이번 과제에선 `useEffect` / fetch 불필요

## 완료 기준

- [ ] 이름 입력 시 실시간으로 목록이 좁혀짐 (controlled input)
- [ ] 상태 필터가 동작하고, 검색어와 **함께** 적용됨
- [ ] 결과 0명일 때 빈 상태 문구 표시
- [ ] 보여줄 목록을 state로 저장하지 않고 계산으로 처리
- [ ] 지우기 버튼으로 검색어 초기화
- [ ] `any` 미사용, `key` 경고 0, `npm run build` 통과

## 생각해볼 점 (리뷰 때 논의)

- "검색어"는 state인데 "필터링된 목록"은 왜 state가 아니어야 하는가 (두 개를 state로 두면 생기는 동기화 버그)
- controlled vs uncontrolled input의 차이, 왜 React에선 controlled가 기본인가
- 검색·필터·(03의)부서 탭까지 조건이 여러 개일 때, 조건들을 어떻게 조합하면 읽기 쉬운가 (`filter` 체이닝 vs 한 번의 `filter` 안에서 `&&`)
- 입력할 때마다 전체 배열을 다시 필터링하는 게 성능상 괜찮은가 — 언제부터 `useMemo`가 필요해지는가 (지금은 불필요, 개념만)
