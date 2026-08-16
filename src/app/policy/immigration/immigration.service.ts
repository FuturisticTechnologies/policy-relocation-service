import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject, Subscription } from 'rxjs';

import { BaseService } from '@app/core/commonServices/base.service';

@Injectable({
  providedIn: 'root'
})
export class ImmigrationService  extends BaseService {

  constructor( protected http: HttpClient ) {
    super(http);
  }

  // POST: save immigration benefit data
  saveImmigration(benefitId: number,  payload: any): Observable<any> {
    return this.http.post(`${this.apiBaseUrl + '/benefits/' + benefitId + '/immigrations'}`, payload);
  }

  // GET: get immigration benefit data
  getImmigration(benefitId: number, immigrationId: number): Observable<any> {
    return this.http.get(`${this.apiBaseUrl + '/benefits/' + benefitId + '/immigrations/' + immigrationId }`);
  }

  // PUT: update immigration benefit data
  updateImmigration(benefitId: number, immigrationId: number, payload: any): Observable<any> {
    return this.http.put(`${this.apiBaseUrl + '/benefits/' + benefitId + '/immigrations/' + immigrationId }`, payload);
  }
}
