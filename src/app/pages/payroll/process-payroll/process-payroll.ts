import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment.development';

@Component({
  selector: 'app-process-payroll',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './process-payroll.html',
  styleUrl: './process-payroll.css'
})
export class ProcessPayrollComponent {

  form: FormGroup;
  processing = false;
  message = '';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient
  ) {
    this.form = this.fb.group({
      month: [null, Validators.required],
      year: [new Date().getFullYear(), Validators.required]
    });
  }

  processPayroll() {
    if (this.form.invalid) return;

    this.processing = true;
    this.message = '';

    this.http.post(
      environment.apiUrl + '/payroll/process',
      this.form.value
    ).subscribe({
      next: () => {
        this.message = 'Payroll processed successfully';
        this.processing = false;
      },
      error: err => {
        this.message = err?.error || 'Payroll already processed for this period';
        this.processing = false;
      }
    });
  }
}
