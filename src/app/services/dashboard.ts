import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private apiUrl = environment.apiUrl + '/dashboard/summary';

  constructor(private http: HttpClient) {}

  getSummary() {
    return this.http.get<any>(this.apiUrl);
  }
}
