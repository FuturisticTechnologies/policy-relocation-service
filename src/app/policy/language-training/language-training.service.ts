import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject, Subscription } from 'rxjs';

import { BaseService } from '@app/core/commonServices/base.service';

@Injectable({
  providedIn: 'root'
})
export class LanguageTrainingService extends BaseService {

  constructor( protected http: HttpClient ) {
    super(http);
  }

  // POST: save duplicate housing benefit data
  saveLanguageTraining(benefitId: number,  payload: any): Observable<any> {
    return this.http.post(`${this.apiBaseUrl + '/benefits/' + benefitId + '/language-training-benefits'}`, payload);
  }

  // GET: get duplicate housing benefit data
  getLanguageTraining(benefitId: number, languageTrainingBenefitId: number): Observable<any> {
    return this.http.get(`${this.apiBaseUrl + '/benefits/' + benefitId + '/language-training-benefits/' + languageTrainingBenefitId}`);
  }

  // PUT: update duplicate housing benefit data
  updateLanguageTraining(benefitId: number, languageTrainingBenefitId: number, payload: any): Observable<any> {
    return this.http.put(`${this.apiBaseUrl + '/benefits/' + benefitId + '/language-training-benefits/' + languageTrainingBenefitId}`, payload);
  }
}
