import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';

// Service Import
import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';
import { CommonConstants } from '@app/core/commonConstants/constants';

@Component({
  selector: 'app-policy-container',
  templateUrl: './policy-container.component.html',
  styleUrls: ['./policy-container.component.css']
})
export class PolicyContainerComponent implements OnInit, OnDestroy {

  // Variable Declaration
  isEdit = false;
  companyId;
  policyInfo = {};
  fromCompanyId;
  benefitId = 0;
  generalInfo:any;

  // Subscriptions
  policies$: Subscription;
  routeSub$: Subscription;
  menu$: Subscription;

  constructor(
    private router: Router,
    private activateRoute: ActivatedRoute,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService) { }

  ngOnInit(): void {
    if (this.router.url.toLowerCase().includes('create')) {
      this.isEdit = false;
    } else if (this.router.url.toLowerCase().includes('edit')) {
      this.isEdit = true;
    }

    this.getRouteParams();
  }

  getRouteParams() {
    this.routeSub$ = this.activateRoute.queryParams.subscribe(params => {
      this.companyId = parseInt(params['id']) | 0;
      this.fromCompanyId = parseInt(params['from']) | 0;
      this.benefitId = parseInt(params['bid']) | 0;
      
      if (this.companyId > 0) {
        
        if(this.fromCompanyId > 0) {
          this.getPolicyCloneData();
        } 
        else {
          this.getGeneralInfo();  
        }
      }

    });
  }

  getGeneralInfo() {
    this.policies$ = this.policyService.getGeneralInfo(this.companyId).subscribe(response => {   

      this.policyInfo = {
        'corporationPolicyId': this.companyId,
        'generalInfo': response
      }
      this.generalInfo = response;
      // if(response && response.coreFlexInd == 'Y' && response?.pointBasedFlexInd == 'Y'){
      //   this.commonService.setItemInMemory(CommonConstants.StorageKey.IsCoreFlex, true);
      // }else{
      //   this.commonService.removeItem(CommonConstants.StorageKey.IsCoreFlex);
      // }
     
      let IsNewPolicy = this.commonService.getItemFromMemory(CommonConstants.StorageKey.IsNewPolicy);     
      if(!IsNewPolicy){                           
            this.getPolicyData(); 
      } else {
        this.policyService.getPolicyInfo().subscribe((res)=>{
          if(!res){
            this.policyService.setPolicyInfo(this.policyInfo);
          }

        })
      }
    });
  }

  getPolicyData() {
    this.policies$ = this.policyService.getPolicy(this.companyId,this.benefitId).subscribe(response => {
      if(response)
       {
        if(response.data && response.data.coreFlexInd == 'Y' && response.data?.pointBasedFlexInd == 'Y'){
          this.commonService.setItemInMemory(CommonConstants.StorageKey.IsCoreFlex, true);
        }else{
          this.commonService.removeItem(CommonConstants.StorageKey.IsCoreFlex);
        }
        
        let obj = response.data;
        obj['generalInfo'] = this.generalInfo;
        this.policyService.setPolicyInfo(obj); 
        this.getBenefitMenus();
      
        }
    });
  }

  getPolicyCloneData() {
    this.policies$ = this.policyService.getClonePolicy(this.fromCompanyId, this.companyId).subscribe(response => {   
       
      if(response) {
         this.policyService.setPolicyInfo(response); 
         this.navigationService.setNavigationInfo(response.policyBenefitCategoryObject);
      }
    });
  }

   // Get Benefits Menu
   getBenefitMenus() {
    this.menu$ = this.navigationService.getBenefitsMenu(this.benefitId).subscribe(response => {

      this.navigationService.setRawMenuList(response.data.policyBenefitMenuResponseObjectList);
      this.navigationService.setNavigationInfo(response.data.policyBenefitMenuResponseObjectList);
    })
  }

  ngOnDestroy() {
    if (this.policies$) {
      this.policies$.unsubscribe();
    }

    if (this.routeSub$) {
      this.routeSub$.unsubscribe();
    }
  }

}
