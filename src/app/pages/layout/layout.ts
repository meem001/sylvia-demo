import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { RouterModule } from '@angular/router';
import { Employee } from '../../Models/employee.model';
import { EmployeeFormComponent } from '../employee/employee-form/employee-form.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
     RouterModule,
    EmployeeFormComponent   // 🔥 IMPORTANT
  ],
  templateUrl: './layout.html',
  styleUrls: ['./layout.css']
})
export class Layout {

  // 🔥 Modal state (GLOBAL)
  showDialog = false;
  selectedEmployee: Employee | null = null;

  // 🔹 Called from employee list
  openAddEmployee(): void {
    this.selectedEmployee = null;
    this.showDialog = true;
  }

  openEditEmployee(emp: Employee): void {
    this.selectedEmployee = emp;
    this.showDialog = true;
  }

  closeDialog(): void {
    this.showDialog = false;
  }

  onEmployeeSaved(): void {
    this.showDialog = false;
    // optional: trigger refresh via service / signal later
  }

 toggle(key: keyof typeof this.open) {
  this.open[key] = !this.open[key];
}
  open = {
  admin: false,
  employee: false,
  payrollConfig: false,
  payroll: false
};
}
