import './catwork.scss';
import EmployeeCard from "./EmployeeCard.tsx";
import type { Employee } from "./types.tsx";

function DepartmentSection({employee}: {employee: Record<string, Employee[]>}) {
  const keys = Object.keys(employee);

  return <div className="d-flex flex-col g-24">
    {
      keys.map((key:string)=> {
        const text = employee[key].some(e => e.status === "out");

        return <div key={key} className="d-flex flex-col g-6">
          <span className="fz-14 txt-gray01">{key} {`(${employee[key].length}명)`}
            {!text ? <span className="fz-14 txt-gray01"> 전원 근무중</span> : null}
          </span>

          {
            employee[key].map(employee => {
              return <EmployeeCard employee={employee} key={employee.id}/>
            })
          }

        </div>
      })
    }
  </div>;
}

export default DepartmentSection;