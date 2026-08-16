import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';

// Service Import
import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';

import { TabFactory } from '@app/policy/classes';
import { Subject, Subscription } from 'rxjs';
import { CommonConstants } from '@app/core/commonConstants/constants';

import { BaseComponent } from '@app/policy/base/base.component';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import Swal from "sweetalert2";

/*

* Description: This component is used for saving Home Leave.

* Author: Vinit

* Date: Mar 04, 2021

*/

@Component({
  selector: 'app-temporary-living',
  templateUrl: './temporary-living.component.html',
  styleUrls: ['./temporary-living.component.css']
})
export class TemporaryLivingComponent extends BaseComponent implements OnInit, OnDestroy {

   // Variables Declaration
   policyInfo: any;
   requestObj = {};
   chkEnum = CommonConstants.CHKBoxType;
   actionType = CommonConstants.ActionType;
   parentForm = 'tempLiving';
 
   employeeType: string;   // CURREMP|NEWHIRE|BOTHEQUL|BOTHDIFF
   homeOwnerType: string;  // HOMEOWNR|RENTER|BOTHEQUL|BOTHDIFF
 
   // Tabs List
   transportationTabs = [];
   lodgingTabs = [];
   mealsTabs = [];
   
   // Classes
   ltTransportationObj: TabFactory;
   ltLodgingObj: TabFactory;
   ltMealsObj: TabFactory;
 
   // Pass data to child components
   notify: Subject<boolean> = new Subject();
 
   // Subscription
   policyDataSub$: Subscription;
   saveData$: Subscription;
   get$: Subscription;
   data$: Subscription;

   // Tab Data List
  transportationFormDataList = [];
  lodgingFormDataList = [];
  mealsFormDataList = [];
  
   // Constructor
   constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private ngxService: NgxUiLoaderService) { 

      super(router, fb, policyService, navigationService);

      this.ltTransportationObj = new TabFactory();
      this.ltLodgingObj = new TabFactory();
      this.ltMealsObj = new TabFactory();
  }

  ngOnInit(): void {
    this.createMainForm();
    this.getPolicyInfo();        
  }

  getPolicyInfo() {
    this.policyDataSub$ = this.policyService.getPolicyInfo().subscribe(data => {     
      
      if (data && data.generalInfo) {
        this.policyInfo = data;
        this.employeeType = data.generalInfo.employeeType;
        this.homeOwnerType = data.generalInfo.homeOwnerType;
        this.companyId = data.generalInfo.corporationPolicyId;

        super.setParentFormData(this.parentForm); 
        this.setFormData();
      }
    });
  }

    // This method is used to create Reactive Form.
    createMainForm() {
      this.formObj = this.fb.group( {
        lodging: [],
        lodgingEmpTypeInd: [],
        lodgingHomeTypeInd: [],
        tempLivingLodgingList: [],

        meals: [],
        mealsEmpTypeInd: [],
        mealsHomeTypeInd: [],
        tempLivingMealsList: [],

        tranportation: [],
        tranportationEmpTypeInd: [],
        tranportationHomeTypeInd: [],
        tempLivingTranportationList: [],

        tempLivingComment: []
      });
    }

   // Home Leave Lodging Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  lodgingCheckBoxes_onChange(e, btnId) {    
    
    this.lodgingTabs = this.checkBoxes_onChange(e, btnId, this.ltLodgingObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('tempLivingLodgingList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('tempLivingLodgingList', null);
    }
  }

  // Home Leave Meals Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  mealsCheckBoxes_onChange(e, btnId) {    
    this.mealsTabs = this.checkBoxes_onChange(e, btnId, this.ltMealsObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('tempLivingMealsList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('tempLivingMealsList', null);
    }
  }

    // Home Leave Transportation Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  trpCheckBoxes_onChange(e, btnId) {
    this.transportationTabs = this.checkBoxes_onChange(e, btnId, this.ltTransportationObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('tempLivingTranportationList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('tempLivingTranportationList', null);
    }
  }

  save(actionType) {
    this.transportationFormDataList = [];
    this.lodgingFormDataList = [];
    this.mealsFormDataList = [];

    this.resetValidation(this.ltTransportationObj, this.ltLodgingObj, this.ltMealsObj);
    this.notify.next(true);
    this.saveData(actionType);
  }

  saveData(actionType) {
    
    this.formObj.get('tempLivingTranportationList').patchValue(this.transportationFormDataList);
    this.formObj.get('tempLivingLodgingList').patchValue(this.lodgingFormDataList);
    this.formObj.get('tempLivingMealsList').patchValue(this.mealsFormDataList);

    this.policyInfo = super.setPolicyStatus(this.policyInfo);
    
    // Validate All Tabs data
    let isFormValid = this.isFormValid(this.formObj, this.ltTransportationObj, this.ltLodgingObj, this.ltMealsObj);
    if(!isFormValid)
    {
      this.commonService.errorAlert(CommonConstants.Message.RequiredMissing);
      return false;
    }

    // Check whether entire form is empty or not. If empty then set null in request object so that empty icon can be set in Menu option.
    let isFormEmpty = this.isFormEmpty(this.formObj);

    if(isFormEmpty && (actionType === this.actionType.Next || actionType === this.actionType.Submit)) {
      this.commonService.errorAlert(CommonConstants.Message.EmptyData);
      return false;
    }    

    const requestObj = {
      ...this.policyInfo,
      'tempLiving': isFormEmpty ? null : this.formObj.value
    }

    // This method will be called on Submit button to check whether benefits are filled up or not.
    if(actionType === this.actionType.Submit && !this.isFormReadyToSubmit(requestObj)) {
      this.commonService.errorAlert(CommonConstants.Message.NotReady);
      return false;
    }
    
    this.ngxService.start();
    this.saveData$ = this.policyService.savePolicy(requestObj).subscribe(response => {
      if(actionType === this.actionType.Save || actionType === this.actionType.Next) {
        this.getPolicyData(actionType);
      } else if(actionType === this.actionType.Submit) { 
         this.ngxService.stop();
         this.commonService.successAlert(CommonConstants.Message.DataSaved); 
         this.router.navigate(['/viewPolicy']);
      }
    });
  }

  getTransportationFormData(formData) { 
    this.transportationFormDataList.push(formData);      
  }

  getLodgingFormData(formData) {
    this.lodgingFormDataList.push(formData);
  }

  getMealsFormData(formData) {
    this.mealsFormDataList.push(formData);
  }

  // Get Data from Service Endpoint
  getPolicyData(actionType) {
    this.get$ = this.policyService.getPolicy(this.companyId, this.benefitId).subscribe(response => {
      this.ngxService.stop();
      if (actionType == this.actionType.Save) {
        this.policyService.setPolicyInfo(response);
        this.getPolicyInfo();
        this.commonService.successAlert(CommonConstants.Message.SavedSuccess);
      }
      else if (actionType == this.actionType.Next) {
        this.policyService.setPolicyInfo(response);
        super.next();
      }

      this.setFormData();
    });
  }

  setFormData() {
    this.data$ = this.policyService.getPolicyInfo().subscribe(obj=> {      
      //Transportation Tab
      this.ltTransportationObj.param = this.ltTransportationObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'tranportation', 'tranportationEmpTypeInd', 'tranportationHomeTypeInd').param;

      this.transportationTabs = this.ltTransportationObj.perform(this.ltTransportationObj.param);

      //Lodging Tab
      this.ltLodgingObj.param = this.ltLodgingObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'lodging', 'lodgingEmpTypeInd', 'lodgingHomeTypeInd').param;

      this.lodgingTabs = this.ltLodgingObj.perform(this.ltLodgingObj.param);

      //Meal Tab
      this.ltMealsObj.param = this.ltMealsObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'meals', 'mealsEmpTypeInd', 'mealsHomeTypeInd').param;

      this.mealsTabs = this.ltMealsObj.perform(this.ltMealsObj.param);
    });
  }

  back() {
    //this.router.navigateByUrl(`/policy/edit/policybenefits?id=${this.companyId}`);
    super.back();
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
    
    if (this.get$)
      this.get$.unsubscribe();

    if (this.saveData$)
      this.saveData$.unsubscribe();

    if(this.data$)
      this.data$.unsubscribe();
  }
}
