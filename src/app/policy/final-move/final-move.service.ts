import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject, Subscription } from 'rxjs';

import { BaseService } from '@app/core/commonServices/base.service';

@Injectable({
  providedIn: 'root'
})
export class FinalMoveService extends BaseService {

  constructor( protected http: HttpClient ) {
    super(http);
  }

  // POST: save duplicate housing benefit data
  saveFinalMove(benefitId: number,  payload: any): Observable<any> {
    return this.http.post(`${this.apiBaseUrl + '/benefits/' + benefitId + '/final-move-benefits'}`, payload);
  }

  // GET: get duplicate housing benefit data
  getFinalMove(benefitId: number, finalMoveBenefitId: number): Observable<any> {
    return this.http.get(`${this.apiBaseUrl + '/benefits/' + benefitId + '/final-move-benefits/' + finalMoveBenefitId}`);
  }

  // PUT: update duplicate housing benefit data
  updateFinalMove(benefitId: number, finalMoveBenefitId: number, payload: any): Observable<any> {
    return this.http.put(`${this.apiBaseUrl + '/benefits/' + benefitId + '/final-move-benefits/' + finalMoveBenefitId}`, payload);
  }


  //   // POST: save duplicate housing benefit data
  // saveFinalMove(benefitId: number,  payload: any): Observable<any> {
  //   return this.http.post('http://10.131.164.94:9004/benefits/' + benefitId + '/final-move-benefits', payload);
  // }

  // // GET: get duplicate housing benefit data
  // getFinalMove(benefitId: number, finalMoveBenefitId: number): Observable<any> {
  //   return this.http.get('http://10.131.164.94:9004/benefits/' + benefitId + '/final-move-benefits/' + finalMoveBenefitId);
  // }

  // // PUT: update duplicate housing benefit data
  // updateFinalMove(benefitId: number, finalMoveBenefitId: number, payload: any): Observable<any> {
  //   return this.http.put('http://10.131.164.94:9004/benefits/' + benefitId + '/final-move-benefits/' + finalMoveBenefitId, payload);
  // }


}
