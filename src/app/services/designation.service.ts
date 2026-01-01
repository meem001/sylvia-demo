import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Designation } from '../Models/designation.model';

@Injectable({
  providedIn: 'root'
})
export class DesignationService {
  private baseUrl = '/api/designations';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Designation[]> {
    return this.http.get<Designation[]>(this.baseUrl);
  }
}
