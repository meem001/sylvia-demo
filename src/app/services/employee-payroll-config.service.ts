import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EmployeePayrollConfig } from '../Models/employee-payroll-config.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeePayrollConfigService {

  private baseUrl = '/api/employee-payroll-configs';

  constructor(private http: HttpClient) {}

  getAll(): Observable<EmployeePayrollConfig[]> {
    return this.http.get<EmployeePayrollConfig[]>(this.baseUrl);
  }

  create(data: any): Observable<void> {
    return this.http.post<void>(this.baseUrl, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
