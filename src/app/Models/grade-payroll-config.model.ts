export interface GradePayrollConfig {
  id: number;
  gradeId: number;
  gradeName: string;
  payrollHeadId: number;
  payrollHeadName: string;
  valueType: number; // 1 = Percentage, 0 = Fixed
  value: number;
  isActive: boolean;
}
