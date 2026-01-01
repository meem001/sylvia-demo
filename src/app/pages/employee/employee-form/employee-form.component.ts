import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
  OnChanges,
  SimpleChanges
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { Employee } from '../../../Models/employee.model';
import { EmployeeService } from '../../../services/employee.service';
import { Grade } from '../../../Models/grade.model';
import { GradeService } from '../../../services/grade.service';
import { Department } from '../../../Models/department.model';
import { Designation } from '../../../Models/designation.model';
import { DepartmentService } from '../../../services/department.service';
import { DesignationService } from '../../../services/designation.service';



@Component({
  selector: 'app-employee-form',
  standalone: true,
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule
  ]
})
export class EmployeeFormComponent implements OnInit, OnChanges {

  grades: Grade[] = [];
departments: Department[] = [];
designations: Designation[] = [];

  @Input() employee: Employee | null = null;
  @Output() saved = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  form: FormGroup;

  constructor(
  private fb: FormBuilder,
  private employeeService: EmployeeService,
  private gradeService: GradeService,
  private departmentService: DepartmentService,
  private designationService: DesignationService
) {
  this.form = this.fb.group({
    employeeCode: ['', Validators.required],
    fullName: ['', Validators.required],
    gradeId: [null, Validators.required],
    departmentId: [null, Validators.required],
    designationId: [null, Validators.required],
    basicSalary: [0, [Validators.required, Validators.min(0)]],
    status: [1, Validators.required]
  });
}

  ngOnInit(): void {
    // ❌ do nothing here
    this.gradeService.getAll().subscribe(res => this.grades = res);
  this.departmentService.getAll().subscribe(res => this.departments = res);
  this.designationService.getAll().subscribe(res => this.designations = res);
  }

  ngOnChanges(changes: SimpleChanges): void {
  if (changes['employee'] && this.employee) {
    this.form.patchValue({
      employeeCode: this.employee.employeeCode,
      fullName: this.employee.fullName,
      gradeId: this.employee.gradeId,
      departmentId: this.employee.departmentId,
      designationId: this.employee.designationId,
      basicSalary: this.employee.basicSalary,
      status: this.employee.status
    });
  }

  if (changes['employee'] && !this.employee) {
    this.form.reset({
      employeeCode: '',
      fullName: '',
      gradeId: null,
      departmentId: null,
      designationId: null,
      basicSalary: 0,
      status: 1
    });
  }
}
  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = {
      employeeCode: this.form.value.employeeCode,
      fullName: this.form.value.fullName,
      gradeId: this.form.value.gradeId,
      departmentId: this.form.value.departmentId,
      designationId: this.form.value.designationId,
      basicSalary: this.form.value.basicSalary,
      status: this.form.value.status
    };

    if (this.employee?.id) {
      this.employeeService
        .update(this.employee.id, payload)
        .subscribe(() => this.saved.emit());
    } else {
      this.employeeService
        .create(payload)
        .subscribe(() => this.saved.emit());
    }
  }
}
