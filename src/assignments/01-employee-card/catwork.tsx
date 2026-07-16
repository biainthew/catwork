/*
import './catwork.scss';
import employees from '../../data/employees.json';

interface Employee {
  "id": string,
  "name": string,
  "position": string,
  "department": string,
  "status": string,
  "joinedYear": number,
  "skills": Array<string>,
  "themeColor": string,
  "isNew": boolean,
  "color": string
}

function EmployeeCard() {
  return <div className="profile">
    <div>
      <h2 className="fz-24 fw-b">직원 프로필</h2>
      <span className="fz-14 txt-gray01"><span>(주)냥냥상사</span>·<span>전체
        직원 <span>{employees.length}</span>명</span></span>
    </div>
    <div className="d-flex g-24">
      {
        employees.map((employee: Employee) => {
          return <div className="card" key={employee.id}>
            <div className="d-flex justify-between align-start">
              <div className={`sur txt-white ${employee.color}`}>{employee.name.substring(0, 1)}</div>
              <div
                  className={`chip-a ${employee.status === "근무중" ? "green" : employee.status === "낮잠중" ? "purple" : "orange"}`}>
                <span></span>{employee.status}</div>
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
        })
      }
    </div>
  </div>;
}

export default EmployeeCard;*/
