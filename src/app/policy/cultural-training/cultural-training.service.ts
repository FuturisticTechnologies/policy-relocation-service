import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject, Subscription } from 'rxjs';

import { BaseService } from '@app/core/commonServices/base.service';

@Injectable({
  providedIn: 'root'
})
export class CulturalTrainingService extends BaseService {

  constructor( protected http: HttpClient ) {
    super(http);
  }

  // POST: save duplicate housing benefit data
  saveCulturalTraining(benefitId: number,  payload: any): Observable<any> {
    return this.http.post(`${this.apiBaseUrl + '/benefits/' + benefitId + '/cultural-training-benefits'}`, payload);
  }

  // GET: get duplicate housing benefit data
  getCulturalTraining(benefitId: number, culturalTrainingBenefitId: number): Observable<any> {
    return this.http.get(`${this.apiBaseUrl + '/benefits/' + benefitId + '/cultural-training-benefits/' + culturalTrainingBenefitId}`);
  }

  // PUT: update duplicate housing benefit data
  updateCulturalTraining(benefitId: number, culturalTrainingBenefitId: number, payload: any): Observable<any> {
    return this.http.put(`${this.apiBaseUrl + '/benefits/' + benefitId + '/cultural-training-benefits/' + culturalTrainingBenefitId}`, payload);
  }
}
