import './catwork.scss';
import type {Employee} from "../02-employee-list/types.tsx";
import employee from "../../data/employees.json";
import {useState} from "react";
import EmployeeCard from "./EmployeeCard.tsx";

const WorkingStatus = [
  {key: "working", label: "근무중", class: "green"},
  {key: "napping", label: "낮잠중", class: "purple"},
  {key: "out", label: "외근중", class: "orange"},
] as const;

function groupByStatus(employees: Employee[]): Record<string, Employee[]> {
  return employees.reduce((acc: Record<string, Employee[]>, employee: Employee) => {
    const key: string = employee.status;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(employee);
    return acc;
  }, {} as Record<string, Employee[]>);
}

function getWorkingStatus(status:string) {
  let result = "";
  WorkingStatus.forEach((item) => {
    if (status === item.key) {
      result = item.label;
    }
  })
  return result;
}

function WorkingStateTabs() {

  const [activeTab, setActiveTab] = useState("전체");
  const [searchText, setSearchText] = useState("");

  const statuses = ["전체", ...Object.keys(groupByStatus(employee))];

  const filtered = employee.filter(empl => {
    if (searchText === "" && activeTab === "전체") {
      return true;
    } else if (searchText === "") {
      return empl.status == activeTab;
    } else if (activeTab === "전체") {
      return empl.name.includes(searchText);
    } else return empl.name.includes(searchText) && empl.status == activeTab;
  })

  return <div className="profile">
    <div>
      <h2 className="fz-24 fw-b">직원 검색과 필터</h2>
      <span className="fz-14 txt-gray01">이름 검색 + 상태 필터가 동시에 적용 · 보이는 목록은 원본에서 계산(파생 상태)</span>
    </div>
    <div className="d-flex flex-col g-16">
      <div className="d-flex justify-between">
        <div className="input w-360">
          <input type="text" placeholder="이름으로 검색" value={searchText} onChange={(e)=>setSearchText(e.target.value)}/>
          <button className="btn-close sm" onClick={()=>setSearchText("")}>X</button>
        </div>
        <div className="d-flex g-6">
          {
            statuses.map(status => {
              const active = activeTab === status
              return <button className={`tab ${active ? "active" : null}`}
                             key={status}
                             onClick={() => setActiveTab(status)}>{getWorkingStatus(status) || status}</button>
            })
          }
        </div>
      </div>
      <div className="fz-13 txt-gray01">
        표시 중<span className={`fw-b ${filtered.length === 0 ? "txt-brown" : "txt-bk"}`}> {filtered.length}명</span> / 전체 <span>{employee.length}명</span>
      </div>

      {
        filtered.map(employee => {
          return <EmployeeCard employee={employee} key={employee.id}/>
        })
      }

      {
        filtered.length === 0 ?
          <div className="empty">
            <div className="ico-search">O</div>
            <div className="d-flex flex-col g-4 align-center">
              <span className="fz-16 fw-b txt-gray03">검색 결과가 없어요</span>
              <span className="fz-13 txt-gray02">다른 검색어나 필터를 시도해 보세요</span>
            </div>
          </div>
          : null
      }

    </div>
  </div>
}

export default WorkingStateTabs;