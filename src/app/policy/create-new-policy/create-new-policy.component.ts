import { Component, OnInit, OnDestroy } from '@angular/core';
import { catchError, debounceTime, distinctUntilChanged, filter, map, switchMap, take, tap } from 'rxjs/operators';
import { concat, Observable, of, Subject, Subscription } from 'rxjs';
import { Router } from '@angular/router';

// Service Import
import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';
import { CommonConstants } from '@app/core/commonConstants/constants';
import { NgSelectConfig } from '@ng-select/ng-select';

export interface Person {
  id: string;
  name: string;
}

@Component({
  selector: 'app-create-new-policy',
  templateUrl: './create-new-policy.component.html',
  styleUrls: ['./create-new-policy.component.css']
})
export class CreateNewPolicyComponent implements OnInit, OnDestroy {

  // Variable Declaration
  client$: Observable<Person[]>;
  clientLoading = false;
  clientInput$ = new Subject<string>();
  policyList = [];
  showPolicy = false;
  selectedPolicy: any;
  showNext = false;
  showSavedPolicy = false;
  savedPolicyGeneralInfo: any = null;
  benefitId: any;

  // Subscriptions
  policies$: Subscription;

  // Constructor
  constructor(
    private router: Router,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private config: NgSelectConfig) {
 // this.config.notFoundText="";
  }


  ngOnInit() {
    this.loadClients();
    localStorage.setItem('companyId', null);
    this.policyService.setPolicyInfo(null);
    this.navigationService.setNavigationInfo(null);
  }

  trackByFn(item) {
    return item.companyId;
  }

  onChange($event) {
    this.showNext = false;
    if ($event) {
      this.showPolicy = true;
      this.getPolicies($event['companyId']);
    } else {
      this.showPolicy = false;
    }
  }

  getPolicies(companyId) {
    if (companyId) {
      let parms = {
        companyId: companyId,
        empNo: JSON.parse(sessionStorage.getItem('user')).empId
      }
      this.policies$ = this.policyService.getPolicyList(parms).subscribe(response => {
        let data = response.data.corporationPoliciesList;
        for (let item in data) {
          data[item].bindName = data[item].policyDescription + " (# " + data[item].corporationPolicyId + ")";
        }
        this.policyList = data;
      }, (error) => {
        this.policyList = [];
      });
    }
  }

  onPolicyChange($event) {
    this.selectedPolicy = $event;
    this.showNext = false;
    this.showSavedPolicy = false;
    this.savedPolicyGeneralInfo = null;
    this.showNext = true;
    // this.policyService.getPolicy(this.selectedPolicy.corporationPolicyId, this.benefitId).subscribe(result => {
    //   if(result == null) {
    //     this.showNext = true;
    //   } else {
    //     this.showSavedPolicy = true;
    //     this.savedPolicyGeneralInfo = { ...result.generalInfo,
    //                                     'policyType': this.policyService.getPolicyTypeDesc(result.generalInfo.policyType),
    //                                     'homeOwnerType': this.policyService.getHomeOwnerTypeDesc(result.generalInfo.homeOwnerType),
    //                                     'employeeType': this.policyService.getEmployeeTypeDesc(result.generalInfo.employeeType)};
    //   }
    // });
  }

  private loadClients() {
    this.client$ = concat(
      of([]), // default items
      this.clientInput$.pipe(
        debounceTime(1000),
        distinctUntilChanged(),
        tap((item) => this.clientLoading = true),
        switchMap(term =>         
          term?  this.policyService.getClientList({"filterBy":term,"empNo": JSON.parse(sessionStorage.getItem('user')).empId
        }).pipe(  
          map(res =>{ if(res.data){
            this.clientLoading = false
            return res.data;
          }else{
            this.clientLoading = false
            return []
          }
        }
          ),     
          catchError(() => of([])), // empty list on error
          tap(() => this.clientLoading = false)
        ): this.clearOldDropdownList())
      )
    )
  }
  // function used to clean previous serarched dropdownlist
  clearOldDropdownList(){
    this.clientLoading = false;
    return of([])
  }
  next() {    
    localStorage.setItem('companyId', this.selectedPolicy['corporationPolicyId']);
    this.commonService.setItemInMemory(CommonConstants.StorageKey.IsNewPolicy, true);
    this.router.navigate(['/policy/edit/generalinfo'], { queryParams: { id: this.selectedPolicy['corporationPolicyId'] } });
  }

  viewPolicy(corpPolicyId: number) {
    this.commonService.removeItem(CommonConstants.StorageKey.IsNewPolicy);
    this.router.navigate(['/policy/edit/generalinfo'], { queryParams: { 'id': corpPolicyId } });
  }

  ngOnDestroy() {
    if (this.policies$) {
      this.policies$.unsubscribe();
    }
  }
}
