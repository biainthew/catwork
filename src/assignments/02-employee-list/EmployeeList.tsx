import './catwork.scss';
import DepartmentSection from "./DepartmentSection.tsx";
import employee from '../../data/employees.json';
import type {Employee} from "./types.tsx";

function groupByDepartment(employees: Employee[]): Record<string, Employee[]> {
  return employees.reduce((acc: Record<string, Employee[]>, employee:Employee) => {
    const key:string = employee.department;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(employee);
    return acc;
  }, {} as Record<string, Employee[]>);
}

function EmployeeList() {

  const grouped = groupByDepartment(employee);

  return <div className="profile">
    <div>
      <h2 className="fz-24 fw-b">직원 프로필</h2>
      <span className="fz-14 txt-gray01"><span>(주)냥냥상사</span>·<span>전체
        직원 <span>{employee.length}</span>명</span></span>
    </div>
    <DepartmentSection employee={grouped} />
  </div>;
}

export default EmployeeList;