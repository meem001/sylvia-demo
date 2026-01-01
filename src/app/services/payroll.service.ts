import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { PayrollResult } from '../Models/payroll-result.model';

@Injectable({
  providedIn: 'root'
})
export class PayrollService {

  private baseUrl = `${environment.apiUrl}/payroll`;

  constructor(private http: HttpClient) {}

  // ===========================
  // Payroll Results (Main Table)
  // Allowance columns included
  // ===========================
  getPayrollResults(
    month: number,
    year: number
  ): Observable<PayrollResult[]> {
    return this.http.get<PayrollResult[]>(
      `${this.baseUrl}/results?month=${month}&year=${year}`
    );
  }
}
