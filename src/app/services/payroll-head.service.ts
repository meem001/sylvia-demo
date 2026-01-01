import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PayrollHead } from '../Models/payroll-head.model';

@Injectable({
  providedIn: 'root'
})
export class PayrollHeadService {

  private baseUrl = 'http://localhost:5119/api/payroll-heads';

  constructor(private http: HttpClient) {}

  getAll(): Observable<PayrollHead[]> {
    return this.http.get<PayrollHead[]>(this.baseUrl);
  }

  getById(id: number): Observable<PayrollHead> {
    return this.http.get<PayrollHead>(`${this.baseUrl}/${id}`);
  }

  create(data: Omit<PayrollHead, 'id'>): Observable<void> {
    return this.http.post<void>(this.baseUrl, data);
  }

  update(id: number, data: Omit<PayrollHead, 'id'>): Observable<void> {
    return this.http.put<void>(`${this.baseUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}

