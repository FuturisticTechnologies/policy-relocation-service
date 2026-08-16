import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject, Subscription } from 'rxjs';

import { BaseService } from '@app/core/commonServices/base.service';

@Injectable({
  providedIn: 'root'
})
export class HouseHuntingTripService extends BaseService {

  constructor( protected http: HttpClient ) {
    super(http);
  }

  // POST: save duplicate housing benefit data
  saveHouseHunting(benefitId: number,  payload: any): Observable<any> {
    return this.http.post(`${this.apiBaseUrl + '/benefits/' + benefitId + '/house-hunting-trip'}`, payload);
  }

  // GET: get duplicate housing benefit data
  getHouseHunting(benefitId: number, houseHuntingTripBenefitId: number): Observable<any> {
    return this.http.get(`${this.apiBaseUrl + '/benefits/' + benefitId + '/house-hunting-trip/' + houseHuntingTripBenefitId}`);
  }

  // PUT: update duplicate housing benefit data
  updateHouseHunting(benefitId: number, houseHuntingTripBenefitId: number, payload: any): Observable<any> {
    return this.http.put(`${this.apiBaseUrl + '/benefits/' + benefitId + '/house-hunting-trip/' + houseHuntingTripBenefitId}`, payload);
  }
}
