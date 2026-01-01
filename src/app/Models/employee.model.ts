export interface Employee {
  id?: number;              // backend id (optional)
  employeeCode: string;
  fullName: string;
  gradeId: number;
  departmentId: number;
  designationId: number;
  basicSalary: number;
  status: number;           // 1 = Active, 0 = Inactive
}
