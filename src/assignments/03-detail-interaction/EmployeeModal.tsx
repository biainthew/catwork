import type {Employee} from "./types.tsx";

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

function getWorkingYears(joinedYear:number) {
  let today = new Date();
  return today.getFullYear() - joinedYear + 1;
}

function EmployeeModal({employee, onClose}: { employee: Employee, onClose: () => void }) {
  const workingStatus = getWorkingStatus(employee.status);
  return <div>
    <div className="modal">
      <div className="d-flex justify-between">
        <span className="fz-16 fw-b txt-gray03">직원 상세</span>
        <button className="btn-close" onClick={onClose}>X</button>
      </div>

      <div className="d-flex g-16">
        <div className={`sur txt-white ${employee.color}`}>{employee.name.substring(0, 1)}</div>
        <div className="d-flex flex-col g-6">
          <span className="fz-22 fw-b">{employee.name}</span>
          <div  className="fz-13 txt-gray01"><span>{employee.department}</span> &middot; <span>{employee.position}</span></div>
          <div
              className={`chip-a ${getWorkingClass(employee.status)}`}>
            <span></span>{workingStatus}</div>
        </div>
      </div>

      <div className="line"></div>

      <div className="d-flex justify-between">
        <div className="d-flex flex-col g-6">
          <span className="fz-12 txt-gray02">사번</span>
          <span className="fz-15 fw-b">{employee.id}</span>
        </div>
        <div className="d-flex flex-col g-6">
          <span className="fz-12 txt-gray02">입사 연도</span>
          <span className="fz-15 fw-b">{employee.joinedYear}</span>
        </div>
        <div className="d-flex flex-col g-6">
          <span className="fz-12 txt-gray02">근속 연차</span>
          <span className="fz-15 fw-b">{getWorkingYears(employee.joinedYear)}년차</span>
        </div>
      </div>

      <div className="d-flex flex-col g-6">
        <span className="fz-13 txt-gray01">보유 스킬</span>
        <div className="d-flex f-wrap g-6">
          {employee.skills.map(skill => {
            return <div className="chip-b" key={skill}>{skill}</div>
          })}
        </div>
      </div>
      <div className="d-flex justify-end">
        <button className="btn-close02" onClick={onClose}>닫기</button>
      </div>
    </div>
    <div className="bg" onClick={onClose}></div>
  </div>
}

export default EmployeeModal;