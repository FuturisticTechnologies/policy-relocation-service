import { HttpClient, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BaseService } from "@app/core/commonServices/base.service";
import { Observable } from 'rxjs';
import { map } from "rxjs/operators";
import { GeneralInformationEntity } from "@app/policy/models/general-information-entity";

@Injectable({
    providedIn: 'root'
})
export class ViewAllPoliciesService extends BaseService {
    constructor( protected http: HttpClient ) {
        super(http);
    }

    getAllPolicies(empNo?: number,
                   clientNameFilter?: string,
                   clientIdFilter?: string, 
                   policyNameFilter?: string,
                   empFilter?: string,
                   policyStatus?: string,
                   sortForColumn?: string, 
                   sortOrder?: string, 
                   pageNumber?: number, 
                   pageSize?: number): Observable<GeneralInformationEntity[]> {

        let httpParams = new HttpParams()
        if(empNo != null) {
            httpParams = httpParams.append("empNo", empNo.toString());
        }

        if(clientNameFilter != null) {
            httpParams = httpParams.append("clientName", clientNameFilter);
        }
        if(clientIdFilter != null) {
            httpParams = httpParams.append("clientId", String(clientIdFilter));
        }
        if(policyNameFilter != null) {
            httpParams = httpParams.append("policyName", String(policyNameFilter));
        }
        if(empFilter != null) {
            httpParams = httpParams.append("filterFormEmpNum", empFilter);
        }
        if(sortForColumn != null) {
            httpParams = httpParams.append("orderByName", sortForColumn);
        }
        if(sortOrder != null) {
            httpParams = httpParams.append("orderAscDesc", sortOrder);
        }
        if(pageNumber != null) {
            httpParams = httpParams.append("pageIndex", pageNumber.toString());
        }
        if(pageSize != null) {
            httpParams = httpParams.append("pageSize", pageSize.toString());
        }

        return this.http.get<GeneralInformationEntity>(this.apiBaseUrl + '/policies/benefits', {params: httpParams}).pipe(
                            map(result =>  result['data']['policyBenefitsConfigEmployeeResponseList'])
                        );
    }
}