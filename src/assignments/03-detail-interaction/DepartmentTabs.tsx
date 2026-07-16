import './catwork.scss';
import type {Employee} from "../02-employee-list/types.tsx";
import employee from "../../data/employees.json";
import {useState} from "react";
import EmployeeCard from "./EmployeeCard.tsx";
import EmployeeModal from "./EmployeeModal.tsx";

function groupByDepartment(employees: Employee[]): Record<string, Employee[]> {
  return employees.reduce((acc: Record<string, Employee[]>, employee: Employee) => {
    const key: string = employee.department;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(employee);
    return acc;
  }, {} as Record<string, Employee[]>);
}

function DepartmentTabs() {

  const [activeTab, setActiveTab] = useState("전체");
  const [openEmployee, setOpenEmployee] = useState<Employee | null>(null);

  const grouped = groupByDepartment(employee);
  const keys = ["전체", ...Object.keys(grouped)];

  return <div className="profile">
    <div>
      <h2 className="fz-24 fw-b">부서별 직원</h2>
      <span className="fz-14 txt-gray01">탭을 눌러 부서별로 필터링 · 선택된 탭은 진하게 표시</span>
    </div>
    <div className="d-flex g-6">
      {
        keys.map(key => {
          const active = activeTab === key
          return <button className={`tab ${active ? "active" : null}`}
                         key={key}
                         onClick={() => setActiveTab(key)}>{key}</button>
        })
      }
    </div>
    {
      activeTab === "전체" ?
      employee.map(employee => {
        return <EmployeeCard employee={employee} key={employee.id} onClick={()=>setOpenEmployee(employee)}/>
      })
      :
      grouped[activeTab].map(employee => {
        return <EmployeeCard employee={employee} key={employee.id} onClick={()=>setOpenEmployee(employee)}/>
      })
    }

    {
      openEmployee && <EmployeeModal employee={openEmployee} onClose={() => setOpenEmployee(null)}/>
    }

  </div>
}

export default DepartmentTabs;