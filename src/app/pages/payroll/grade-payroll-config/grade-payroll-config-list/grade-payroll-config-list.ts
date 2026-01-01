import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GradePayrollConfig } from '../../../../Models/grade-payroll-config.model';
import { GradePayrollConfigService } from '../../../../services/grade-payroll-config.service';
// import { GradePayrollConfigFormComponent } from '../grade-payroll-config-form/grade-payroll-config-form.component';
import { GradePayrollConfigFormComponent } from '../grade-payroll-config-form/grade-payroll-config-form';
@Component({
  standalone: true,
  selector: 'app-grade-payroll-config-list',
  imports: [CommonModule, GradePayrollConfigFormComponent],
  templateUrl: './grade-payroll-config-list.html',
  styleUrl: './grade-payroll-config-list.css'
})
export class GradePayrollConfigListComponent implements OnInit {

  configs: GradePayrollConfig[] = [];
  showDialog = false;

  constructor(private service: GradePayrollConfigService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.service.getAll().subscribe(res => this.configs = res);
  }

  openAdd() {
    this.showDialog = true;
  }

  closeDialog() {
    this.showDialog = false;
  }

  onSaved() {
    this.showDialog = false;
    this.load();
  }

  delete(id: number) {
    if (!confirm('Delete this configuration?')) return;
    this.service.delete(id).subscribe(() => this.load());
  }
}
