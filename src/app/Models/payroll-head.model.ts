export interface PayrollHead {
  id: number;
  code: string;
  name: string;
  headType: number; // 0 = Allowance, 1 = Deduction
  isActive: boolean;
}
