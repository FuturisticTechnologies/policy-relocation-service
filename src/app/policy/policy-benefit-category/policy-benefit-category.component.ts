import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';
import { BaseComponent } from '@app/policy/base/base.component';

// Service Import
import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';

import { CommonConstants } from '@app/core/commonConstants/constants';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import Swal from "sweetalert2";
import { PolicyBenefitCategoryService } from '@app/policy/policy-benefit-category/policy-benefit-category.service';

/*

* Description: This component is used for saving Policy Benefit Category.

* Author: Vinit

* Date: Feb 10, 2021

*/

@Component({
  selector: 'app-policy-benefit-category',
  templateUrl: './policy-benefit-category.component.html',
  styleUrls: ['./policy-benefit-category.component.css']
})
export class PolicyBenefitCategoryComponent extends BaseComponent implements OnInit, OnDestroy {

  // Variables Declaration
  //formObj: FormGroup;
  policyInfo: any;
  requestObj = {};
  isChecked = false;
  //companyId: number;
  policyBenefitsConfigData = {};  
  
  // Subscription
  save$: Subscription;
  get$: Subscription;
  policies$: Subscription;
  config$: Subscription;
  menu$: Subscription;
  routeSub$: Subscription;
  update$: Subscription;

  // Dummy Navigation Obj
  policyBenefitCategoryObject = {};

  // Constructor
  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private ngxService: NgxUiLoaderService,
    private policyBenefitCategoryService: PolicyBenefitCategoryService,
    private activateRoute: ActivatedRoute) { 

      super(router, fb, policyService, navigationService);
    }

  ngOnInit(): void {
      this.createMainForm();
      this.getPolicyBenefitsConfigInfo();
      this.getPolicyInfo();   
  }

  selectAllBenefit(event: MatSlideToggleChange) {
    this.isChecked = event.checked;
    if(this.isChecked) {
      for(const field in this.formObj.controls) {
        this.formObj.get(field).patchValue(true);
      }
      this.formObj.markAsTouched();
    } else {
      for(const field in this.formObj.controls) {
        this.formObj.get(field).patchValue(false);
      }
    }
  }

  // This method is used to create Reactive Form.
  createMainForm() {
    this.formObj = this.fb.group( {
      preAcceptanceBenefitInd: [false],
      immigrationBenefitInd: [false],
      houseHuntingBenefitInd: [false],
      oneTimePaymentBenefitInd: [false],
      onGoingBenefitInd: [false],
      houseHoldGoodsBenefitInd: [false],
      finalMoveBenefitInd: [false],
      destinationServiceBenefitInd: [false],
      languageTrainingBenefitInd: [false],
      culturalTrainingBenefitInd: [false],
      homeLeaveBenefitInd: [false],
      homeSaleBenefitInd: [false],
      propertyManagementBenefitInd: [false],
      duplicateHousingBenefitInd: [false],
      temporaryLivingBenefitInd: [false],
      assignmentHousingBenefitInd: [false],
      homePurchaseBenefitInd: [false],
      usRentalAssistanceBenefitInd: [false],
      compensationBenefitInd: [false],
      autoLossBenefitInd: [false],
      hostLocationBenefitInd: [false],
      expnMgmtBenefitInd: [false],
      selectDeselectBenefitInd: []
    });
  }

  getPolicyInfo() {
   this.policies$ = this.policyService.getPolicyInfo().subscribe(data => {
      this.policyInfo = data;    
        if (data) { 
          this.routeSub$ = this.activateRoute.queryParams.subscribe(params => {
            this.companyId = parseInt(params['id']) | 0;
            this.benefitId = parseInt(params['bid']) | 0;
          });
          this.formObj.patchValue(data);
        
          // if(data.lumpSumInternPolicy && (data.lumpSumInternPolicy=="LSUMONLY" || data.lumpSumInternPolicy=="LSUMPLUS")) {
          //   this.formObj.get('oneTimePaymentBenefitInd').patchValue(true);
          //   this.formObj.markAsTouched();
          // } else if(data.generalInfo.lumpSumInternPolicy=="LSUMONLY" || data.generalInfo.lumpSumInternPolicy=="LSUMPLUS") {
          //   this.formObj.get('oneTimePaymentBenefitInd').patchValue(true);
          //   data.policyBenefitCategoryObject.oneTimePaymentBenefitInd = true;
          // }
         
        }
    });
  }

  getPolicyBenefitsConfigInfo() {
    this.config$ = this.policyService.getPolicyBenefitsConfig().subscribe(data => {
      this.policyBenefitsConfigData = data;

      if(data) {
        this.formObj.patchValue(data);
        this.formObj.markAsTouched();
      }
    });
  }

  next() {
    if(!this.isBenefitsSelected()) {
      this.commonService.errorAlert(CommonConstants.Message.RequiredAtLeastOne);
    }
    else {
      //this.convertCheckBoxesValue();
      //this.cleanData();
      const payload = {
        ...this.policyBenefitsConfigData,
        ...this.formObj.value
      }

      let IsNewPolicy = this.commonService.getItemFromMemory(CommonConstants.StorageKey.IsNewPolicy);
      
      this.ngxService.start();
      if(IsNewPolicy && !this.commonService.getItemFromMemory(CommonConstants.StorageKey.IsCoreFlex)) {
       // this.getRouteParams();
        this.save$ = this.policyBenefitCategoryService.saveBenefits(this.companyId, payload).subscribe({
          next: (response: any) => {          
              if(response && response.data) {
                this.benefitId = response.data.policyBenefitsConfigId;
                this.getPolicyData();
                this.commonService.removeItem(CommonConstants.StorageKey.DeleteAllBenefits);
                //super.next();
              }            
          },
          error: error => { 
            // TODO
          }
        });
      } 
      else {
        this.getRouteParams();
        let currentEmp = JSON.parse(sessionStorage.getItem('user'));
        payload.updatedBy = currentEmp.empId;
        this.update$ = this.policyBenefitCategoryService.updateBenefitsConfig(this.companyId, this.benefitId, payload).subscribe({
          next: (response: any) => {          
              if(response && response.data) {
                this.getRouteParams();
                //super.next();
              }            
          },
          error: error => { 
            console.error('There was an error!', error);
          }
        });
      }
      
    }
  }


  // Get Data from Service Endpoint
  getPolicyData() {
    this.get$ = this.policyBenefitCategoryService.getBenefitsConfig(this.companyId, this.benefitId).subscribe(response => {      
      if(response && response.data) {
        this.policyService.setPolicyBenefitsConfig(response.data);
        this.commonService.removeItem(CommonConstants.StorageKey.IsNewPolicy);
        
        this.getRouteParams();

        //this.getBenefitMenus();
      }      
    });
  }

  getRouteParams() {
    this.routeSub$ = this.activateRoute.queryParams.subscribe(params => {
      this.companyId = parseInt(params['id']) | 0;
      this.benefitId = this.benefitId && this.benefitId != 0 ? this.benefitId: parseInt(params['bid']) | 0;
      
      this.getBenefitMenus();
    });
  }

  // Get Benefits Menu
  getBenefitMenus() {
    this.menu$ = this.navigationService.getBenefitsMenu(this.benefitId).subscribe(response => {
      this.ngxService.stop();
      this.policyBenefitCategoryObject = response.data.policyBenefitMenuResponseObjectList;     

      this.navigationService.setRawMenuList(this.policyBenefitCategoryObject);
      this.setNavigation();
    })
  }

  // This function will convert selected policy benefit category checkbox value to string of Y/N.
  // Remove this conversion once fixed on service end.
  // convertCheckBoxesValue() {
  //   for (const field in this.formObj.controls) {
  //     const value = this.formObj.get(field).value;
      
  //     if (value) {        
  //       this.requestObj[field] = true;  // Remove Y to boolean value when service fixes
  //     }      
  //   }
  // }

  isBenefitsSelected(): boolean {
    let ret = false;

    for (const field in this.formObj.controls) {
      const value = this.formObj.get(field).value;
      
      if (value) {        
        ret = true;
      }      
    }

    return ret;
  }

  back() {
    let isCoreFlex = this.commonService.getItemFromMemory('coreflexToPDT')
    if(isCoreFlex){
      this.router.navigateByUrl(`/policy/coreflex/edit/generalinfo?id=${this.companyId}&bid=${this.benefitId}`);
    }else{
      super.back();
    }
    this.commonService.removeItem('coreflexToPDT');
  }

  setNavigation() {    
    this.navigationService.setNavigationInfo(this.policyBenefitCategoryObject);
    // this.router.navigate(['/policy/edit/' + this.navigationService.nextRoute(this.router.url)]);
    super.next();
  } 

  exit() {    
    Swal.fire(this.commonService.confirmAlert(CommonConstants.Message.ExitMsg, "Policy Benefit App")).then((result) => {
      if (result.value) {
        this.router.navigate(['/viewPolicy']);
      }
    });
  }
  
  ngOnDestroy(): void {
    if (this.get$)
      this.get$.unsubscribe();

    if (this.save$)
      this.save$.unsubscribe();

    if(this.policies$)
      this.policies$.unsubscribe();

    if(this.routeSub$)
      this.routeSub$.unsubscribe();

    if(this.config$)
      this.config$.unsubscribe();

    if(this.menu$)
      this.menu$.unsubscribe();

    if(this.update$)
    this.update$.unsubscribe();
  }

}
