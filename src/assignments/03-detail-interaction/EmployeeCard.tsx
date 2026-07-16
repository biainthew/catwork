import './catwork.scss';
import type { Employee } from "./types.tsx";

const WorkingStatus = [
  {key: "working", label: "근무중", class: "green"},
  {key: "napping", label: "낮잠중", class: "purple"},
  {key: "out", label: "외근중", class: "orange"},
] as const;

function getWorkingStatus(status:string) {
  let result = "";
  WorkingStatus.forEach((item) => {
    if (status === item.key) {
      result = item.label;
    }
  })
  return result;
}

function getWorkingClass(status:string) {
  let result = "";
  WorkingStatus.forEach((item) => {
    if (status === item.key) {
      result = item.class;
    }
  })
  return result;
}

function EmployeeCard({employee, onClick}: {employee: Employee, onClick: (employee: Employee) => void}) {
  const workingStatus = getWorkingStatus(employee.status);

  return <div className="card" key={employee.id} onClick={() => onClick(employee)}>
    <div className="d-flex justify-between align-start">
      <div className={`sur txt-white ${employee.color}`}>{employee.name.substring(0, 1)}</div>
      <div
          className={`chip-a ${getWorkingClass(employee.status)}`}>
        <span></span>{workingStatus}</div>
    </div>
    <div>
      <div className="d-flex align-center g-6">
        <span className="fz-18 fw-b">{employee.name}</span>
        {employee.isNew ? <span className="chip-c">NEW</span> : ""}
      </div>
      <div className="fz-13 txt-gray01"><span>{employee.department}</span> &middot;
        <span>{employee.position}</span></div>
    </div>
    <div className="line"></div>
    <div className="d-flex justify-between fz-12 txt-gray02">
      <span>사번 <span>{employee.id}</span></span>
      <span>입사 <span>{employee.joinedYear}</span></span>
    </div>
    <div className="d-flex f-wrap g-6">
      {employee.skills.map(skill => {
        return <div className="chip-b" key={skill}>{skill}</div>
      })}
    </div>
  </div>
}

export default EmployeeCard;