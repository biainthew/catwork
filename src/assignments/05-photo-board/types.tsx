export interface Employee {
  id: string,
  name: string,
  position: string,
  department: string,
  status: string,
  joinedYear: number,
  skills: Array<string>,
  themeColor: string,
  isNew: boolean,
  color: string
}

export interface Photo {
  id: string;
  url: string;
  width: number;
  height: number;
}

export interface PhotoName {
  id: string;
  name: string;
  color: string;
}