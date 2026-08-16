import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject, Subscription } from 'rxjs';

import { BaseService } from '@app/core/commonServices/base.service';

@Injectable({
  providedIn: 'root'
})
export class PreAcceptanceService extends BaseService {

  constructor( protected http: HttpClient ) {
    super(http);
  }

  // POST: save immigration benefit data
  savePreAcceptance(benefitId: number,  payload: any): Observable<any> {
    return this.http.post(`${this.apiBaseUrl + '/benefits/' + benefitId + '/pre-acceptance'}`, payload);
  }

  // GET: get immigration benefit data
  getPreAcceptance(benefitId: number, preAcceptanceBenefitId: number): Observable<any> {
    return this.http.get(`${this.apiBaseUrl + '/benefits/' + benefitId + '/pre-acceptance/' + preAcceptanceBenefitId }`);
  }

  // PUT: update immigration benefit data
  updatePreAcceptance(benefitId: number, preAcceptanceBenefitId: number, payload: any): Observable<any> {
    return this.http.put(`${this.apiBaseUrl + '/benefits/' + benefitId + '/pre-acceptance/' + preAcceptanceBenefitId }`, payload);
  }
}
