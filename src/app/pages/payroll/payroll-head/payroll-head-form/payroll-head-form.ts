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
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

// import { PayrollHead } from '../../../Models/payroll-head.model';
// import { PayrollHeadService } from '../../../services/payroll-head.service';
import { PayrollHead } from '../../../../Models/payroll-head.model';
import { PayrollHeadService } from '../../../../services/payroll-head.service';

@Component({
  selector: 'app-payroll-head-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './payroll-head-form.html',
  styleUrl: './payroll-head-form.css',
})
export class PayrollHeadFormComponent implements OnInit, OnChanges {

  @Input() payrollHead: PayrollHead | null = null;
  @Output() saved = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  form!: FormGroup;
  isEdit = false;
  id!: number;

  constructor(
    private fb: FormBuilder,
    private payrollHeadService: PayrollHeadService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      headType: [0, Validators.required],
      isActive: [true]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['payrollHead'] && this.payrollHead) {
      this.isEdit = true;
      this.id = this.payrollHead.id;

      this.form.patchValue({
        code: this.payrollHead.code,
        name: this.payrollHead.name,
        headType: this.payrollHead.headType,
        isActive: this.payrollHead.isActive
      });
    }

    if (changes['payrollHead'] && !this.payrollHead) {
      this.isEdit = false;
      this.form.reset({
        code: '',
        name: '',
        headType: 0,
        isActive: true
      });
    }
  }

  submit() {
    if (this.form.invalid) return;

    const req = this.isEdit
      ? this.payrollHeadService.update(this.id, this.form.value)
      : this.payrollHeadService.create(this.form.value);

    req.subscribe(() => this.saved.emit());
  }
}
