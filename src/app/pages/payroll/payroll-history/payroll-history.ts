import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment.development';
// import { environment } from '../../../../environments/environment.development';

@Component({
  selector: 'app-payroll-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payroll-history.html',
  styleUrl: './payroll-history.css'
})
export class PayrollHistoryComponent implements OnInit {

  history: any[] = [];
  loading = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
     console.log('PayrollHistoryComponent loaded');
  this.loadHistory();
  }

loadHistory() {
  this.loading = true;

  this.http.get<any[]>(
    '/api/payroll/history'
  ).subscribe({
    next: res => {
      console.log('HISTORY RESPONSE:', res);
      this.history = res;
      this.loading = false;
    },
    error: err => {
      console.error('HISTORY ERROR:', err);
      this.loading = false;
    }
  });
}
}
