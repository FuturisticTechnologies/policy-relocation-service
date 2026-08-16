import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject, Subscription } from 'rxjs';

import { BaseService } from '@app/core/commonServices/base.service';

@Injectable({
  providedIn: 'root'
})
export class DuplicateHousingService extends BaseService {

  constructor( protected http: HttpClient ) {
    super(http);
  }

  // POST: save duplicate housing benefit data
  saveDuplicateHousing(benefitId: number,  payload: any): Observable<any> {
    return this.http.post(`${this.apiBaseUrl + '/benefits/' + benefitId + '/duplicate-housing'}`, payload);
  }

  // GET: get duplicate housing benefit data
  getDuplicateHousing(benefitId: number, dupHousingBenefitId: number): Observable<any> {
    return this.http.get(`${this.apiBaseUrl + '/benefits/' + benefitId + '/duplicate-housing/' + dupHousingBenefitId}`);
  }

  // PUT: update duplicate housing benefit data
  updateDuplicateHousing(benefitId: number, dupHousingBenefitId: number, payload: any): Observable<any> {
    return this.http.put(`${this.apiBaseUrl + '/benefits/' + benefitId + '/duplicate-housing/' + dupHousingBenefitId}`, payload);
  }
}
