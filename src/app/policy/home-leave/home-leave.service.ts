import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject, Subscription } from 'rxjs';

import { BaseService } from '@app/core/commonServices/base.service';

@Injectable({
  providedIn: 'root'
})
export class HomeLeaveService extends BaseService {

  constructor( protected http: HttpClient ) {
    super(http);
  }

  // POST: save duplicate housing benefit data
  saveHomeLeave(benefitId: number,  payload: any): Observable<any> {
    return this.http.post(`${this.apiBaseUrl + '/benefits/' + benefitId + '/home-leave-benefits'}`, payload);
  }

  // GET: get duplicate housing benefit data
  getHomeLeave(benefitId: number, homeLeaveBenefitId: number): Observable<any> {
    return this.http.get(`${this.apiBaseUrl + '/benefits/' + benefitId + '/home-leave-benefits/' + homeLeaveBenefitId}`);
  }

  // PUT: update duplicate housing benefit data
  updateHomeLeave(benefitId: number, homeLeaveBenefitId: number, payload: any): Observable<any> {
    return this.http.put(`${this.apiBaseUrl + '/benefits/' + benefitId + '/home-leave-benefits/' + homeLeaveBenefitId}`, payload);
  }
}
