export interface EmployeeAllowanceItem {
  payrollHead: string;
  totalAmount: number;
}

export interface EmployeeAllowanceResponse {
  employeeId: number;
  employeeCode: string;
  employeeName: string;
  allowances: EmployeeAllowanceItem[];
  totalAllowance: number;
}
