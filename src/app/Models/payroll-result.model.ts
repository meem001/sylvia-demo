export interface PayrollResult {
  employeeId: number;
  employeeCode: string;
  employeeName: string;
  gradeName: string;
  basicSalary: number;

  allowanceMap: { [key: string]: number }; // 🔥 dynamic

  totalAllowance: number;
  totalDeduction: number;
  netSalary: number;
}
