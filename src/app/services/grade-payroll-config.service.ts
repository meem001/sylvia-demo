import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { GradePayrollConfig } from '../Models/grade-payroll-config.model';

@Injectable({ providedIn: 'root' })
export class GradePayrollConfigService {

  private baseUrl = environment.apiUrl + '/grade-payroll-configs';

  constructor(private http: HttpClient) {}

  getAll(): Observable<GradePayrollConfig[]> {
    return this.http.get<GradePayrollConfig[]>(this.baseUrl);
  }

  create(data: any): Observable<void> {
    return this.http.post<void>(this.baseUrl, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
