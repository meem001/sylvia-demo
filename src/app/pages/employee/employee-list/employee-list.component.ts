import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Employee } from '../../../Models/employee.model';
import { EmployeeService } from '../../../services/employee.service';

@Component({
  standalone: true,
  selector: 'app-employee-list',
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css'],
  imports: [CommonModule]
})
export class EmployeeListComponent implements OnInit {

  employees: Employee[] = [];

  // 🔥 Emit events to layout / parent
  @Output() addEmployee = new EventEmitter<void>();
  @Output() editEmployee = new EventEmitter<Employee>();

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.employeeService.getAll().subscribe({
      next: res => {
        console.log(this.employees);
        
        this.employees = res ?? [];
      },
      error: err => {
        console.error('Failed to load employees', err);
        this.employees = [];
      }
    });
  }

  // 🔹 Open Add Employee (handled by layout)
  openAdd(): void {
    this.addEmployee.emit();
  }

  // 🔹 Open Edit Employee (handled by layout)
  openEdit(emp: Employee): void {
    this.editEmployee.emit(emp);
  }

  delete(id: number): void {
    const emp = this.employees.find(e => e.id === id);
    if (!emp) return;

    if (emp.status === 0) {
      alert('Inactive employee cannot be deleted');
      return;
    }

    if (!confirm('Delete employee?')) return;

    this.employeeService.delete(id).subscribe(() => {
      this.loadEmployees();
    });
  }
}
