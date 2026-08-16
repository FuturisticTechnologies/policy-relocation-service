import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { EmployeeTypeList, HomeOwnerTypeList, PolicyTypeList } from '@app/policy/data';

import { Observable, BehaviorSubject, Subscription, of } from 'rxjs';

import { BaseService } from '@app/core/commonServices/base.service';
import { catchError, map } from 'rxjs/operators';


/*

* Description: This service is used for saving Policy Information

* Author: Adesh

* Date: Feb 10, 2021

*/

@Injectable({
  providedIn: 'root'
})
export class PolicyService extends BaseService {

  // General Information Object
  private policyInfoSubject$ = new BehaviorSubject(null);
  policyRequest = this.policyInfoSubject$.asObservable();

  // Set Policy Information
  setPolicyInfo(obj: any) {
    this.policyInfoSubject$.next(obj);
  }

  // Get Policy Information
  getPolicyInfo(): Observable<any> {
    return this.policyInfoSubject$.asObservable();
  }
  ////

  // TAB Information Object
  private flexBenefitType$ = new BehaviorSubject(null);
  flxBenefitType = this.flexBenefitType$.asObservable();

  // Set Policy Information
  setFlexBenefitType(obj: any) {
    this.flexBenefitType$.next(obj);
  }

  // Get Policy Information
  getFlexBenefitType(): Observable<any> {
    return this.flexBenefitType$.asObservable();
  }

  // Policy Benefit Config
  private policyBenefitConfigSubject$ = new BehaviorSubject(null);

  // Set Policy Benefits Config
  setPolicyBenefitsConfig(obj: any) {
    this.policyBenefitConfigSubject$.next(obj);
  }

  // Get Policy Benefit Config
  getPolicyBenefitsConfig(): Observable<any> {
    return this.policyBenefitConfigSubject$.asObservable();
  }


getClientList(param: any): Observable<any> {
  let httpParams = new HttpParams() 
  let filterBy= param.filterBy ? param.filterBy.toString():"";
  httpParams = httpParams.append("filterBy", filterBy);
  httpParams = httpParams.append("empNo", param.empNo.toString());  
  return this.http.get(`${this.companyApiBaseUrl + '/companies'}`, {params: httpParams} )  
}

  getPolicyList(param: any): Observable<any> {
    let httpParams = new HttpParams()
    httpParams = httpParams.append("companyId", param.companyId);
    httpParams = httpParams.append("empNo", param.empNo.toString());
    return this.http.get(`${this.apiBaseUrl + '/policies/'}`, { params: httpParams });
  }

  // Saving the Policy Information
  savePolicy(payload: any): Observable<any> {
    return this.http.post(`${this.baseUrl + 'save-policy'}`, payload);
  }

  // getClientList(param: any): Observable<any> {
  //   return this.http.get(`${this.baseUrl + 'lightObject/companies/' + param}`);
  // }

  // getPolicyList(param: any): Observable<any> {
  //   return this.http.get(`${this.baseUrl + 'lightObject?company-id=' + param}`);
  // }

  // getPolicyData(corporationPolicyId): Observable<any> {
  //   return this.http.get(`${this.baseUrl + corporationPolicyId}`);
  // }

  getGeneralInfo(corporationPolicyId): Observable<any> {
    return this.http.get(`${this.apiBaseUrl + '/policies/' + corporationPolicyId}`);
  }

  // getPolicy(corporationPolicyId): Observable<any> {
  //   return this.http.get(`${this.baseUrl + 'get-policy/' + corporationPolicyId}`);
  // }

  getPolicy(corporationPolicyId, benefitId): Observable<any> {
    return this.http.get(`${this.apiBaseUrl + '/policies/' + corporationPolicyId + '/benefits/' + benefitId}`);
  }

  getPolicyTypeDesc(policyTypeCode: string): string {
    let result = policyTypeCode;
    PolicyTypeList.filter(item => item.value == policyTypeCode).map(item => result = item.name);

    return result;
  }

  getHomeOwnerTypeDesc(homeOwnerTypeCode: string): string {
    let result = homeOwnerTypeCode;
    HomeOwnerTypeList.filter(item => item.value == homeOwnerTypeCode).map(item => result = item.name);

    return result;
  }

  getEmployeeTypeDesc(employeeTypeCode: string): string {
    let result = employeeTypeCode;
    EmployeeTypeList.filter(item => item.value == employeeTypeCode).map(item => result = item.name);

    return result;
  }

  getClonePolicy(fromCorporationPolicyId: string, toCorporationPolicyId: string): Observable<any> {
    return this.http.get(`${this.baseUrl + 'clone-policy/from/' + fromCorporationPolicyId + '/to/' + toCorporationPolicyId}`);
  }

  deletePolicy(generalInformationId): Observable<any> {
    console.log(`${this.baseUrl + 'delete-policy/' + generalInformationId}`);
    return this.http.delete(`${this.baseUrl + 'delete-policy/' + generalInformationId}`);
  }

  //flex policy setup API
  




/*

* Description: This section is used for  CoreFlex Module

* Author: Tarush

* Date: Sep 27, 2021

*/

/////////////////////////////////  CoreFlex Methods Start //////////////////////////////////////////

getPolicyBenefitsGroups(): Observable<any> {
  return this.http.get(`${this.apiBaseUrl + '/benefits/group-benefits-list'}`);
}

//policy setup info
private flexPolicySetuoInfoSubject$ = new BehaviorSubject(null);
flexSetupPolicyRequest = this.flexPolicySetuoInfoSubject$.asObservable();

// Set Policy Information
setFlexSetupPolicyInfo(obj: any) {
  this.flexPolicySetuoInfoSubject$.next(obj);
}

// Get Policy Information
getFlexSetupPolicyInfo(): Observable<any> {
  return this.flexPolicySetuoInfoSubject$.asObservable();
}

postFlexPolicySetup(policyBenefitConfigId, payload: any): Observable<any> {
  return this.http.post(`${this.apiBaseUrl + '/flex-policies/benefits/'+ policyBenefitConfigId +'/flex-setup'}`, payload);
}

updatePolicySetup(policyBenefitConfigId,SetupId,payload: any):Observable<any>{
  return this.http.put(`${this.apiBaseUrl + '/flex-policies/benefits/'+policyBenefitConfigId+'/flex-setup/'+SetupId}`, payload);
}

getFlexPolicySetup(policyBenefitConfigId): Observable<any> {
  console.log('in service')
  return this.http.get(`${this.apiBaseUrl + '/flex-policies/benefits/' + policyBenefitConfigId +'/flex-setup'}`);
}

getBenefitDefaultData(benefitTypeCode): Observable<any> {
  console.log('in service')
  return this.http.get(this.apiBaseUrl+'/benefits/'+benefitTypeCode+'/benefit-configuration');
}
  
getCustomBundle(policyBenefitConfigId): Observable<any> {
  return this.http.get(`${this.apiBaseUrl + '/flex-benefits/benefits/' + policyBenefitConfigId +'/custom-bundles'}`);
}
  
deleteCustomBundle(policyBenefitConfigId, flexCustomBundleId): Observable<any> {
  return this.http.delete(`${this.apiBaseUrl + '/flex-benefits/benefits/' + policyBenefitConfigId +'/custom-bundles/'+ flexCustomBundleId}`);
}

/////////////////////////////////   CoreFlex Methods End //////////////////////////////////////////


}