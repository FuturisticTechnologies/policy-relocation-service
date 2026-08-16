import { CollectionViewer } from "@angular/cdk/collections";
import { DataSource } from "@angular/cdk/table";
import { GeneralInformationEntity } from "@app/policy/models/general-information-entity";
import { Observable } from "rxjs";
import { BehaviorSubject } from "rxjs";
import { ViewAllPoliciesService } from "@app/policy/services/view-all-policies.service";
import { catchError } from "rxjs/operators";
import { of } from "rxjs";
import { finalize } from "rxjs/operators";

export class PoliciesDataSource implements DataSource<GeneralInformationEntity> {

    private policiesSubject = new BehaviorSubject<GeneralInformationEntity[]>([]);
    private loadingSubject = new BehaviorSubject<boolean>(false);

    public loading$ = this.loadingSubject.asObservable();
    public policiesSubject$: Observable<GeneralInformationEntity[]> = this.policiesSubject.asObservable();

    constructor(private viewAllPoliciesService: ViewAllPoliciesService) {}

    connect(collectionViewer: CollectionViewer): Observable<GeneralInformationEntity[]> {
        return this.policiesSubject.asObservable();
    }

    disconnect(collectionViewer: CollectionViewer): void {
        this.policiesSubject.complete();
        this.loadingSubject.complete();
    }
  
    loadViewAllPolicies(empNo?: number,
                        clientNameFilter?: string,
                        clientIdFilter?: string, 
                        policyNameFilter?: string,
                        empFilter?: string,
                        policyStatus?: string,
                        sortForColumn?: string, 
                        sortOrder?: string, 
                        pageNumber?: number, 
                        pageSize?: number) {
        
        this.loadingSubject.next(true);

        this.viewAllPoliciesService.getAllPolicies(empNo, clientNameFilter, clientIdFilter, policyNameFilter, empFilter, policyStatus,
                                                   sortForColumn, sortOrder, pageNumber, pageSize)
                                    .pipe(
                                        catchError(() => of([])),
                                        finalize(() => this.loadingSubject.next(false)))
                                    
                                    .subscribe(policy => this.policiesSubject.next(policy));
    }  
}