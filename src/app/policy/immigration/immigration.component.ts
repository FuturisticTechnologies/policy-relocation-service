import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';

import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';

import { TabFactory } from '@app/policy/classes';
import { Subject, Subscription } from 'rxjs';
import { CommonConstants } from '@app/core/commonConstants/constants';

import { BaseComponent } from '@app/policy/base/base.component';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import Swal from "sweetalert2";
import { ImmigrationService } from '@app/policy/immigration/immigration.service';
import { PolicyBenefitCategoryService } from '@app/policy/policy-benefit-category/policy-benefit-category.service';

/*

* Description: This component is used for saving immigration.

* Author: Vinit

* Date: Feb 18, 2021

*/
@Component({
  selector: 'app-immigration',
  templateUrl: './immigration.component.html',
  styleUrls: ['./immigration.component.css']
})
export class ImmigrationComponent extends BaseComponent implements OnInit, OnDestroy {

  // Variable Declaration
  policyInfo: any;
  requestObj = {};
  chkEnum = CommonConstants.CHKBoxType;
  actionType = CommonConstants.ActionType;
  parentForm = 'immigration';
  immiId:number;

  employeeType: string;   // CURREMP|NEWHIRE|BOTHEQUL|BOTHDIFF
  homeOwnerType: string;  // HOMEOWNR|RENTER|BOTHEQUL|BOTHDIFF

  // Tabs List
  feesTabs = []; 
  travelTabs = [];

  // Classes
  ltFeesObj: TabFactory;  
  ltTravelObj: TabFactory;  

  // Pass data to child components
  notify: Subject<boolean> = new Subject();

  // Subscription
  policyDataSub$: Subscription;
  saveData$: Subscription;
  get$: Subscription;
  data$: Subscription;
  routeSub$: Subscription;
  immiDataSub$: Subscription;

  // Tab Data List
  immigrationFeeList = []; 
  immigrationTravelList = []; 

  // Constructor
  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private ngxService: NgxUiLoaderService,
    public policyBenefitCategoryService: PolicyBenefitCategoryService,
    private immigrationService: ImmigrationService,
    private activateRoute: ActivatedRoute) {
      super(router, fb, policyService, navigationService);

      this.ltFeesObj = new TabFactory();  
      this.ltTravelObj = new TabFactory(); 
       
      //this.ltFeesObj.param.isBenefitChecked = true;   
    }

  ngOnInit(): void {
    this.createMainForm();
    this.getRouteParams();
  }

  getRouteParams() {
    this.routeSub$ = this.activateRoute.queryParams.subscribe(params => {
      this.companyId = parseInt(params['id']) | 0;
      this.benefitId = parseInt(params['bid']) | 0;
      this.immiId = parseInt(params['sbid']) | 0;
    });

    this.getPolicyInfo();

    if(this.immiId)
      this.getImmigrationInfo();
  }

  getImmigrationInfo() {
    this.immiDataSub$ = this.immigrationService.getImmigration(this.benefitId,this.immiId).subscribe(response => {
      if(response.data) {
        this.formObj.patchValue(response.data);
        this.setFormData(response.data);
      } 
    });
  }

  getPolicyInfo() {
    this.policyDataSub$ = this.policyBenefitCategoryService.getBenefitsConfig(this.companyId, this.benefitId).subscribe(data => {     
      
      if (data && data.data) {
        this.policyInfo = data;
        this.employeeType = data.data.employeeTypeCode;
        this.homeOwnerType = data.data.homeownerTypeCode;
        //this.companyId = data.data.corporationPolicyId;
        //super.setParentFormData(this.parentForm); 
        //this.setFormData();
      }
    });
  }

  // This method is used to create Reactive Form.
  createMainForm() {
    this.formObj = this.fb.group( {
      immigrationFeeInd: [],
      immigrationFeeEmpTypeInd: [],
      immigrationFeeHomeTypeInd: [],
      immigrationFeeList: [],
      immigrationTravelInd: [],
      immigrationTravelEmpTypeInd: [],
      immigrationTravelHomeTypeInd: [],
      immigrationTravelList: [],
      benefitComment: [],
      benefitCode: ['IMMIGRATION'],
      benefitTypeCode: ['PDT']
    });
  }

  // Immigration Fee Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  feeCheckBoxes_onChange(e, btnId) {
    this.feesTabs = this.checkBoxes_onChange(e, btnId, this.ltFeesObj);
          
    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('immigrationFeeList', Validators.required);      
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
      this.setFormValidator('immigrationFeeList', null);     
    }
  }

     // Immigration Travel Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  travelCheckBoxes_onChange(e, btnId) {
        this.travelTabs = this.checkBoxes_onChange(e, btnId, this.ltTravelObj);
      
    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){    
      this.setFormValidator('immigrationTravelList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) { 
      this.setFormValidator('immigrationTravelList', null);
    }
  }

  save(actionType) {
    
    this.immigrationFeeList = []; 
    this.immigrationTravelList = [];
     

    this.resetValidation(this.ltFeesObj,this.ltTravelObj);
       
    this.notify.next(true);  
    
    this.saveData(actionType);
  }

  saveData(actionType) {
    
    this.formObj.get('immigrationFeeList').patchValue(this.immigrationFeeList); 
    this.formObj.get('immigrationTravelList').patchValue(this.immigrationTravelList);  
    
    //this.policyInfo = super.setPolicyStatus(this.policyInfo);

    // Validate All Tabs data
    let isFormValid = this.isFormValid(this.formObj, this.ltFeesObj,this.ltTravelObj);
       
    if(!isFormValid) { 
       this.commonService.errorAlert(CommonConstants.Message.RequiredMissing);
       return false; 
    }

     // Check whether entire form is empty or not. If empty then set null in request object so that empty icon can be set in Menu option.
     let isFormEmpty = this.isFormEmpty(this.formObj);

     if(isFormEmpty && (actionType === this.actionType.Next || actionType === this.actionType.Submit)) {
       this.commonService.errorAlert(CommonConstants.Message.EmptyData);
       return false;
     }  

    const requestObj = this.formObj.value;
    
    // This method will be called on Submit button to check whether benefits are filled up or not.
    if(actionType === this.actionType.Submit && !this.isFormReadyToSubmit(requestObj)) {
      this.commonService.errorAlert(CommonConstants.Message.NotReady);
      return false;
    }

    let currentEmp = JSON.parse(sessionStorage.getItem('user'));
    this.ngxService.start();
    if(this.immiId) {
      requestObj.updatedBy = currentEmp.empId;
      let feeCodeList = requestObj.immigrationFeeList;
      feeCodeList.forEach(element => { 
        if(element.authorizedFeeCodeList) {
          let feeArr = [];
          element.authorizedFeeCodeList.map(value => { 
            if(typeof value === 'string') { feeArr.push({"authorizedFeeCode" : value}); }
            else { feeArr.push({"authorizedFeeCode" : value.authorizedFeeCode}); }
          });
          element.authorizedFeeCodeList = feeArr;
        }
      });
      
      this.saveData$ = this.immigrationService.updateImmigration(this.benefitId, this.immiId, requestObj).subscribe(response => {
        if(actionType === this.actionType.Save || actionType === this.actionType.Next) {
          this.getPolicyData(actionType);
        } else if(actionType === this.actionType.Submit) { 
           this.ngxService.stop();
           this.commonService.successAlert(CommonConstants.Message.DataSaved); 
           this.router.navigate(['/viewPolicy']);
          } 
      });
    } else {
      requestObj.createdBy = currentEmp.empId;
      let feeCodeList = requestObj.immigrationFeeList;
      feeCodeList.forEach(element => { 
        if(element.authorizedFeeCodeList) {
          let feeArr = [];
          element.authorizedFeeCodeList.map(value => { 
            if(typeof value === 'string') { feeArr.push({"authorizedFeeCode" : value}); }
            else { feeArr.push({"authorizedFeeCode" : value.authorizedFeeCode}); }
          });
          element.authorizedFeeCodeList = feeArr;
        }
      });
      this.saveData$ = this.immigrationService.saveImmigration(this.benefitId,requestObj).subscribe(response => {
        if(actionType === this.actionType.Save || actionType === this.actionType.Next) {
          this.getPolicyData(actionType);
        } else if(actionType === this.actionType.Submit) { 
           this.ngxService.stop();
           this.commonService.successAlert(CommonConstants.Message.DataSaved); 
           this.router.navigate(['/viewPolicy']);
          } 
      });
    }

  }

   // Get data from child component using Emit event
    getFeeFormData(formData) {    
      this.immigrationFeeList.push(formData);
    }
  
    // Get data from child component using Emit event
    getTravelFormData(formData) {    
      this.immigrationTravelList.push(formData);
    }

   // Get Data from Service Endpoint
   getPolicyData(actionType) {
    this.get$ = this.policyService.getPolicy(this.companyId, this.benefitId).subscribe(response => {     
      this.ngxService.stop();
      if (actionType == this.actionType.Save) {
        this.commonService.successAlert(CommonConstants.Message.SavedSuccess);
      }
      else if(actionType == this.actionType.Next) {
        super.next();
      }
      
    });
  }

  back() {
    //this.router.navigateByUrl(`/policy/edit/policybenefits?id=${this.companyId}`);
    super.back();
  }

  setFormData(obj) {
    if(obj) {
      //Fee Tab
      this.ltFeesObj.param = this.ltFeesObj
                                .setBenefitCheckboxes(obj,'immigrationFeeInd', 'immigrationFeeEmpTypeInd','immigrationFeeHomeTypeInd').param;

      this.feesTabs = this.ltFeesObj.perform(this.ltFeesObj.param);

      //Travel Tab
      this.ltTravelObj.param = this.ltTravelObj
                                .setBenefitCheckboxes(obj, 'immigrationTravelInd', 'immigrationTravelEmpTypeInd','immigrationTravelHomeTypeInd').param;

      this.travelTabs = this.ltTravelObj.perform(this.ltTravelObj.param);
    }
  }

  exit() {    
    Swal.fire(this.commonService.confirmAlert(CommonConstants.Message.ExitMsg, "Policy Benefit App")).then((result) => {
      if (result.value) {
        this.router.navigate(['/viewPolicy']);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.policyDataSub$)
      this.policyDataSub$.unsubscribe();

    if (this.immiDataSub$)
      this.immiDataSub$.unsubscribe();
    
    if(this.get$)
      this.get$.unsubscribe();

    if(this.saveData$)
      this.saveData$.unsubscribe();
    
    if(this.data$)
      this.data$.unsubscribe();

    if(this.routeSub$)
      this.routeSub$.unsubscribe();
  }

}
