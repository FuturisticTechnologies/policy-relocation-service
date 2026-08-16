import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from '@app/core/commonServices/base.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsRentalService extends BaseService {

  
  
  constructor( protected http: HttpClient ) {
    super(http);
  }
  
  // GET: get usRental benefit data
  getUsRental(benefitId: number, usRentalAssistanceBenefitId: number): Observable<any> {
    return this.http.get(`${this.apiBaseUrl + '/benefits/' + benefitId + '/us-rental-assistance-benefits/' + usRentalAssistanceBenefitId }`);
  }
  
  // POST: save usRental benefit data
  saveUsRental(benefitId: number,  payload: any): Observable<any> {
    return this.http.post(`${this.apiBaseUrl + '/benefits/' + benefitId + '/us-rental-assistance-benefits'}`, payload);
  }
  // put: update usRental benefit data
  updateUsRental(benefitId: number, usRentalAssistanceBenefitId: number, payload: any): Observable<any> {
    return this.http.put(`${this.apiBaseUrl + '/benefits/' + benefitId + '/us-rental-assistance-benefits/'+usRentalAssistanceBenefitId}`, payload);
  }
}
