import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../services/dashboard';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  totalEmployees = 0;
  activeEmployees = 0;
  inactiveEmployees = 0;

  constructor(
    private dashboardService: DashboardService,
    private cdr: ChangeDetectorRef   // ✅ ADD THIS
  ) {}

  ngOnInit(): void {
    console.log('Dashboard component initialized');
    this.loadSummary();
  }

  loadSummary(): void {
    console.log('Calling dashboard summary API');

    this.dashboardService.getSummary().subscribe({
      next: (res: any) => {
        console.log('API RESPONSE:', res);

        this.totalEmployees = res.totalEmployees;
        this.activeEmployees = res.activeEmployees;
        this.inactiveEmployees = res.inactiveEmployees;

        this.cdr.detectChanges();   // ✅ FORCE UI UPDATE
      },
      error: err => {
        console.error('API ERROR:', err);
      }
    });
  }
}
