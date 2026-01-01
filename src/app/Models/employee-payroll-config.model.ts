export interface EmployeePayrollConfig {
  id: number;
  employeeId: number;
  employeeCode: string;
  employeeName: string;

  payrollHeadId: number;
  payrollHeadName: string;

  valueType: number; // 1 = Percentage, 0 = Fixed
  value: number;
  isActive: boolean;
}
