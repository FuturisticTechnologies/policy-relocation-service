import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject, Subscription } from 'rxjs';

import { BaseService } from '@app/core/commonServices/base.service';

@Injectable({
  providedIn: 'root'
})
export class PolicyBenefitCategoryService extends BaseService {

  constructor( protected http: HttpClient ) {
    super(http);
  }

  // POST: save the policy benefits categories
  saveBenefits(policyId: number,  payload: any): Observable<any> {
    return this.http.post(`${this.apiBaseUrl + '/policies/' + policyId + '/benefits'}`, payload);
  }

  // GET: get all policy benefit config data
  getBenefitsConfig(policyId: number, benefitId: number): Observable<any> {
    return this.http.get(`${this.apiBaseUrl + '/policies/' + policyId + '/benefits/' + benefitId }`);
  }

  // PUT: update policy benefit config data
  updateBenefitsConfig(policyId: number, benefitId: number, payload: any): Observable<any> {
    return this.http.put(`${this.apiBaseUrl + '/policies/' + policyId + '/benefits/' + benefitId }`, payload);
  }

}
