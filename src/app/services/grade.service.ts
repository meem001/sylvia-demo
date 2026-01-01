import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Grade } from '../Models/grade.model';

@Injectable({
  providedIn: 'root'
})
export class GradeService {

  private baseUrl = '/api/grades';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Grade[]> {
    return this.http.get<Grade[]>(this.baseUrl);
  }
}
