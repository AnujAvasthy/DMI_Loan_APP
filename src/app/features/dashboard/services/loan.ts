import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { LoanApplication } from '../models/loan-application';

@Injectable({
  providedIn: 'root'
})
export class LoanService {

  private readonly http = inject(HttpClient);

  getLoans(): Observable<LoanApplication[]> {

return this.http.get<LoanApplication[]>(
  '/mock-data/loan-applications.json'
);
  }

}