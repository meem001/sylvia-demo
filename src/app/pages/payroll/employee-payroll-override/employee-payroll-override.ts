import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

import { Employee } from '../../../Models/employee.model';
import { PayrollHead } from '../../../Models/payroll-head.model';
import { EmployeePayrollConfig } from '../../../Models/employee-payroll-config.model';

import { EmployeeService } from '../../../services/employee.service';
import { PayrollHeadService } from '../../../services/payroll-head.service';
import { EmployeePayrollConfigService } from '../../../services/employee-payroll-config.service';

@Component({
  selector: 'app-employee-payroll-override',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './employee-payroll-override.html',
  styleUrl: './employee-payroll-override.css'
})
export class EmployeePayrollOverrideComponent implements OnInit {

  form!: FormGroup;

  employees: Employee[] = [];
  payrollHeads: PayrollHead[] = [];
  overrides: EmployeePayrollConfig[] = [];

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService,
    private payrollHeadService: PayrollHeadService,
    private overrideService: EmployeePayrollConfigService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadEmployees();
    this.loadPayrollHeads();
    this.loadOverrides();
  }

  initForm() {
    this.form = this.fb.group({
      employeeId: [null, Validators.required],
      payrollHeadId: [null, Validators.required],
      valueType: [1, Validators.required],
      value: [0, [Validators.required, Validators.min(0)]],
      isActive: [true]
    });
  }

  loadEmployees() {
    this.employeeService.getAll()
      .subscribe(res => this.employees = res);
  }

  loadPayrollHeads() {
    this.payrollHeadService.getAll()
      .subscribe(res => this.payrollHeads = res);
  }

  loadOverrides() {
    this.overrideService.getAll()
      .subscribe(res => this.overrides = res);
  }

  saveOverride() {
    if (this.form.invalid) return;

    this.overrideService.create(this.form.value)
      .subscribe(() => {
        this.form.reset({
          employeeId: null,
          payrollHeadId: null,
          valueType: 1,
          value: 0,
          isActive: true
        });
        this.loadOverrides();
      });
  }

  deleteOverride(id: number) {
    if (!confirm('Delete this override?')) return;

    this.overrideService.delete(id)
      .subscribe(() => this.loadOverrides());
  }
}
