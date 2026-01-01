import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PayrollService } from '../../../services/payroll.service';
import { PayrollResult } from '../../../Models/payroll-result.model';

@Component({
  selector: 'app-payroll-results',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './payroll-results.html',
  styleUrl: './payroll-results.css'
})
export class PayrollResultsComponent {

  form: FormGroup;
  results: PayrollResult[] = [];
  loading = false;

  // 🔥 Dynamic allowance column names
  allowanceColumns: string[] = [];

  // 🔹 Month dropdown with names
  months = [
    { id: 1, name: 'January' },
    { id: 2, name: 'February' },
    { id: 3, name: 'March' },
    { id: 4, name: 'April' },
    { id: 5, name: 'May' },
    { id: 6, name: 'June' },
    { id: 7, name: 'July' },
    { id: 8, name: 'August' },
    { id: 9, name: 'September' },
    { id: 10, name: 'October' },
    { id: 11, name: 'November' },
    { id: 12, name: 'December' }
  ];

  constructor(
    private fb: FormBuilder,
    private payrollService: PayrollService
  ) {
    this.form = this.fb.group({
      month: [null, Validators.required],
      year: [new Date().getFullYear(), Validators.required]
    });
  }

  loadResults() {
    const { month, year } = this.form.value;

    this.loading = true;
    this.results = [];
    this.allowanceColumns = [];

    this.payrollService
      .getPayrollResults(month, year)
      .subscribe({
        next: res => {
          this.results = res;
          this.loading = false;

          // 🔥 Collect dynamic allowance column names
          const set = new Set<string>();

          res.forEach(r => {
            if (r.allowanceMap) {
              Object.keys(r.allowanceMap).forEach(name => set.add(name));
            }
          });

          // keep stable column order
          this.allowanceColumns = Array.from(set);
        },
        error: () => {
          this.loading = false;
        }
      });
  }
}
