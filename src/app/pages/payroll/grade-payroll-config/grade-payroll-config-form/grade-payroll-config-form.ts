import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../environments/environment.development';
import { GradePayrollConfigService } from '../../../../services/grade-payroll-config.service';

@Component({
  standalone: true,
  selector: 'app-grade-payroll-config-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './grade-payroll-config-form.html',
  styleUrl: './grade-payroll-config-form.css'
})
export class GradePayrollConfigFormComponent implements OnInit {

  @Output() saved = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  form!: FormGroup;
  grades: any[] = [];
  payrollHeads: any[] = [];

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private service: GradePayrollConfigService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      gradeId: [null, Validators.required],
      payrollHeadId: [null, Validators.required],
      valueType: [1, Validators.required],
      value: [0, [Validators.required, Validators.min(0)]],
      isActive: [true]
    });

    this.loadGrades();
    this.loadPayrollHeads();
  }

  loadGrades() {
    this.http.get<any[]>(environment.apiUrl + '/grades')
      .subscribe(res => this.grades = res);
  }

  loadPayrollHeads() {
    this.http.get<any[]>(environment.apiUrl + '/payroll-heads')
      .subscribe(res => this.payrollHeads = res);
  }

  submit() {
    if (this.form.invalid) return;

    this.service.create(this.form.value)
      .subscribe(() => this.saved.emit());
  }
}
