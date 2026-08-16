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
import { PolicyBenefitCategoryService } from '../policy-benefit-category/policy-benefit-category.service';
import { PreAcceptanceService } from './pre-acceptance.service';

/*

* Description: This component is used for saving Pre-Acceptance Service.

* Author: Vinit

* Date: Feb 18, 2021

*/
@Component({
  selector: 'app-pre-acceptance',
  templateUrl: './pre-acceptance.component.html',
  styleUrls: ['./pre-acceptance.component.css']
})
export class PreAcceptanceComponent extends BaseComponent implements OnInit, OnDestroy {

  // Variables Declaration
  policyInfo: any;
  requestObj = {};
  chkEnum = CommonConstants.CHKBoxType;
  actionType = CommonConstants.ActionType;
  parentForm = '';

  employeeType: string;   // CURREMP|NEWHIRE|BOTHEQUL|BOTHDIFF
  homeOwnerType: string;  // HOMEOWNR|RENTER|BOTHEQUL|BOTHDIFF

  // Tabs List
  candidateTabs = [];
  transportationTabs = [];
  lodgingTabs = [];
  mealsTabs = [];

  // Classes
  ltCandidateObj: TabFactory;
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
  routeSub$: Subscription;
  paDataSub$: Subscription;
  paId: number;

  // Tab Data List
  candidateFormDataList = [];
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
    private ngxService: NgxUiLoaderService,
    public policyBenefitCategoryService: PolicyBenefitCategoryService,
    private preAcceptanceService: PreAcceptanceService,
    private activateRoute: ActivatedRoute) {

    super(router, fb, policyService, navigationService);

    this.ltCandidateObj = new TabFactory();
    this.ltTransportationObj = new TabFactory();
    this.ltLodgingObj = new TabFactory();
    this.ltMealsObj = new TabFactory();
  }

  ngOnInit(): void {
    this.createMainForm();
    this.getRouteParams();    
  }

  getRouteParams() {
    this.routeSub$ = this.activateRoute.queryParams.subscribe(params => {
      this.companyId = parseInt(params['id']) | 0;
      this.benefitId = parseInt(params['bid']) | 0;
      this.paId = parseInt(params['sbid']) | 0;
    });

    this.getPolicyInfo();

    if(this.paId)
      this.getImmigrationInfo();
  }

  getImmigrationInfo() {
    this.paDataSub$ = this.preAcceptanceService.getPreAcceptance(this.benefitId,this.paId).subscribe(response => {
      if(response.data) {
        this.formObj.patchValue(response.data);
        this.parentForm = response.data;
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
      }
    });
  }

  // This method is used to create Reactive Form.
  createMainForm() {
    this.formObj = this.fb.group({
      preAcceptanceBenefitId: [],
      candidateSelectionInd: [],
      candidateSelectionEmpTypeInd: [],
      candidateSelectionHomeTypeInd: [],
      preAcceptanceCandidateSelectionList: [],

      transportationInd: [],
      tripTransportationEmpTypeInd: [],
      tripTransportationHomeTypeInd: [],
      preAcceptanceTransportationList: [],

      lodgingInd: [],
      tripLodgingEmpTypeInd: [],
      tripLodgingHomeTypeInd: [],
      preAcceptanceLodgingList: [],

      mealsInd: [],
      tripMealsEmpTypeInd: [],
      tripMealsHomeTypeInd: [],
      preAcceptanceMealsList: [],

      benefitComment: [],
      benefitCode: ['PREACCEPTANCE'],
      benefitTypeCode: ['PDT']
    });
  }

  // Pre Acceptance Candidate Selection Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  candidateCheckBoxes_onChange(e, btnId) {
    this.candidateTabs = this.checkBoxes_onChange(e, btnId, this.ltCandidateObj);
    
    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('preAcceptanceCandidateSelectionList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
      this.setFormValidator('preAcceptanceCandidateSelectionList', null);
    }
  }

  // Pre Acceptance Trip Transportation Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  trpCheckBoxes_onChange(e, btnId) {
    this.transportationTabs = this.checkBoxes_onChange(e, btnId, this.ltTransportationObj);

    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('preAcceptanceTransportationList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('preAcceptanceTransportationList', null);
    }
  }

  // Pre Acceptance Trip Lodging Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  lodgingCheckBoxes_onChange(e, btnId) {
    this.lodgingTabs = this.checkBoxes_onChange(e, btnId, this.ltLodgingObj);

    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('preAcceptanceLodgingList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('preAcceptanceLodgingList', null);
    }
  }

  // Pre Acceptance Trip Meals Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  mealsCheckBoxes_onChange(e, btnId) {
    this.mealsTabs = this.checkBoxes_onChange(e, btnId, this.ltMealsObj);

    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('preAcceptanceMealsList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('preAcceptanceMealsList', null);
    }
  }

  save(actionType) {
    
    this.candidateFormDataList = [];
    this.transportationFormDataList = [];
    this.lodgingFormDataList = [];
    this.mealsFormDataList = [];

    this.resetValidation(this.ltCandidateObj, this.ltTransportationObj, this.ltLodgingObj, this.ltMealsObj);  // Reset All Validation (Mar 10)
    this.notify.next(true);
    
    this.saveData(actionType);
  }

  saveData(actionType) {
    
    this.formObj.get('preAcceptanceCandidateSelectionList').patchValue(this.candidateFormDataList);
    this.formObj.get('preAcceptanceTransportationList').patchValue(this.transportationFormDataList);
    this.formObj.get('preAcceptanceLodgingList').patchValue(this.lodgingFormDataList);
    this.formObj.get('preAcceptanceMealsList').patchValue(this.mealsFormDataList);   
    
    // this.policyInfo = super.setPolicyStatus(this.policyInfo);
    
    // Validate All Tabs data (Mar 10)
    let isFormValid = this.isFormValid(this.formObj, this.ltCandidateObj, this.ltTransportationObj, this.ltLodgingObj, this.ltMealsObj);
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
    if(this.paId) {
      requestObj.updatedBy = currentEmp.empId;
      let feeCodeList = requestObj.preAcceptanceTransportationList;
      feeCodeList.forEach(element => { 
        if(element.preAcceptanceTransportTypeList) {
          let feeArr = [];
          element.preAcceptanceTransportTypeList.map(value => { 
            if(typeof value === 'string') { feeArr.push({"transportationTypeCode" : value}); }
            else { feeArr.push({"transportationTypeCode" : value.transportationTypeCode}); }  
          });
          element.preAcceptanceTransportTypeList = feeArr;
        }    
      });
      
      this.saveData$ = this.preAcceptanceService.updatePreAcceptance(this.benefitId, this.paId, requestObj).subscribe(response => {
        if(actionType === this.actionType.Save || actionType === this.actionType.Next) {
          this.getPolicyData(actionType);
        } else if(actionType === this.actionType.Submit) { 
           this.ngxService.stop();
           this.commonService.successAlert(CommonConstants.Message.DataSaved); 
           this.router.navigate(['/viewPolicy']);
          } 
      });
    } 
    else {
      requestObj.createdBy = currentEmp.empId;
      let feeCodeList = requestObj.preAcceptanceTransportationList;
      feeCodeList.forEach(element => { 
        if(element.preAcceptanceTransportTypeList) {
          let feeArr = [];
          element.preAcceptanceTransportTypeList.map(value => { 
            if(typeof value === 'string') { feeArr.push({"transportationTypeCode" : value}); }
            else { feeArr.push({"transportationTypeCode" : value.transportationTypeCode}); }  
          });
          element.preAcceptanceTransportTypeList = feeArr;
        }    
      });
      this.saveData$ = this.preAcceptanceService.savePreAcceptance(this.benefitId,requestObj).subscribe(response => {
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
  getCandidateFormData(formData) {    
    this.candidateFormDataList.push(formData);
  }

  // Get data from child component using Emit event
  getTransportationFormData(formData) {    
    this.transportationFormDataList.push(formData);
  }

  // Get data from child component using Emit event
  getLodgingFormData(formData) {    
    this.lodgingFormDataList.push(formData);
  }

  // Get data from child component using Emit event
  getMealsFormData(formData) {    
    this.mealsFormDataList.push(formData);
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

  setFormData(obj) {
    
        //Candidate Tab
        this.ltCandidateObj.param = this.ltCandidateObj
                                .setBenefitCheckboxes(obj, 'candidateSelectionInd', 'candidateSelectionEmpTypeInd', 'candidateSelectionHomeTypeInd').param;

        this.candidateTabs = this.ltCandidateObj.perform(this.ltCandidateObj.param);

        //Transportation Tab
        this.ltTransportationObj.param = this.ltTransportationObj
                                .setBenefitCheckboxes(obj, 'transportationInd', 'tripTransportationEmpTypeInd', 'tripTransportationHomeTypeInd').param;

        this.transportationTabs = this.ltTransportationObj.perform(this.ltTransportationObj.param);

        //Lodging Tab
        this.ltLodgingObj.param = this.ltLodgingObj
                                .setBenefitCheckboxes(obj, 'lodgingInd', 'tripLodgingEmpTypeInd', 'tripLodgingHomeTypeInd').param;

        this.lodgingTabs = this.ltLodgingObj.perform(this.ltLodgingObj.param);

        //Meal Tab
        this.ltMealsObj.param = this.ltMealsObj
                                .setBenefitCheckboxes(obj, 'mealsInd', 'tripMealsEmpTypeInd', 'tripMealsHomeTypeInd').param;

        this.mealsTabs = this.ltMealsObj.perform(this.ltMealsObj.param);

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
    
    if(this.get$)
      this.get$.unsubscribe();

    if(this.saveData$)
      this.saveData$.unsubscribe();

    if(this.data$)
      this.data$.unsubscribe();

    if(this.routeSub$)
      this.routeSub$.unsubscribe();

    if(this.paDataSub$)
      this.paDataSub$.unsubscribe();
  }

}
