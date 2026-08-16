import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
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
import { PolicyBenefitCategoryService } from '../policy-benefit-category/policy-benefit-category.service';
import { FinalMoveService } from '@app/policy/final-move/final-move.service';

/*

* Description: This component is used for saving Final Move

* Author: Vinit

* Date: March 2, 2021

*/

@Component({
  selector: 'app-final-move',
  templateUrl: './final-move.component.html',
  styleUrls: ['./final-move.component.css']
})
export class FinalMoveComponent extends BaseComponent implements OnInit, OnDestroy {

  // Variables Declaration
  policyInfo: any;
  requestObj = {};
  chkEnum = CommonConstants.CHKBoxType;
  actionType = CommonConstants.ActionType;
  parentForm = '';
  fmId: number;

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
  routeSub$: Subscription;
  fmDataSub$: Subscription;
  updateData$: Subscription;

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
    private ngxService: NgxUiLoaderService,
    public policyBenefitCategoryService: PolicyBenefitCategoryService,
    private finalMoveService: FinalMoveService,
    private activateRoute: ActivatedRoute) {

    super(router, fb, policyService, navigationService);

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
      this.fmId = parseInt(params['sbid']) | 0;
    });

    this.getPolicyInfo();

    if(this.fmId)
      this.getFinalMoveInfo();
  }

  getFinalMoveInfo() {
    this.fmDataSub$ = this.finalMoveService.getFinalMove(this.benefitId,this.fmId).subscribe(response => {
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
      }
    });
  }

  // This method is used to create Reactive Form.
  createMainForm() {
    this.formObj = this.fb.group( {
      transportationInd: [],
      transportationEmpTypeInd: [],
      transportationHomeTypeInd: [],
      finalMoveTransportationList: [],
      lodgingInd: [],
      lodgingEmpTypeInd: [],
      lodgingHomeTypeInd: [],
      finalMoveLodgingList: [],
      mealsInd: [],
      mealsEmpTypeInd: [],
      mealsHomeTypeInd: [],
      finalMoveMealsList: [],
      benefitComment: [''],
      benefitCode: ['FINALMOVE'],
      benefitTypeCode: ['PDT']
    });

  }

  // Language Training Employee Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  trpCheckBoxes_onChange(e, btnId) {
    this.transportationTabs = this.checkBoxes_onChange(e, btnId, this.ltTransportationObj);
    
    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('finalMoveTransportationList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
      this.setFormValidator('finalMoveTransportationList', null);
    }
  }

  // Language Training Family Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  lodgingCheckBoxes_onChange(e, btnId) {
    this.lodgingTabs = this.checkBoxes_onChange(e, btnId, this.ltLodgingObj);

    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('finalMoveLodgingList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('finalMoveLodgingList', null);
    }
  }

  // Language Training Family Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  mealsCheckBoxes_onChange(e, btnId) {
    this.mealsTabs = this.checkBoxes_onChange(e, btnId, this.ltMealsObj);

    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('finalMoveMealsList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('finalMoveMealsList', null);
    }
  }

  save(actionType) {
    
    this.transportationFormDataList = [];
    this.lodgingFormDataList = [];
    this.mealsFormDataList = [];

    this.resetValidation(this.ltTransportationObj, this.ltLodgingObj, this.ltMealsObj);  // Reset All Validation 
    this.notify.next(true);    
    
    this.saveData(actionType);
  }

  saveData(actionType) {
    
    this.formObj.get('finalMoveTransportationList').patchValue(this.transportationFormDataList);
    this.formObj.get('finalMoveLodgingList').patchValue(this.lodgingFormDataList);
    this.formObj.get('finalMoveMealsList').patchValue(this.mealsFormDataList);

    //this.policyInfo = super.setPolicyStatus(this.policyInfo);
    
    // Validate All Tabs data (Mar 10)
    let isFormValid = this.isFormValid(this.formObj, this.ltTransportationObj, this.ltLodgingObj, this.ltMealsObj);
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
    if(this.fmId) {
      requestObj.updatedBy = currentEmp.empId;
      let feeCodeList = requestObj.finalMoveTransportationList;
      feeCodeList.forEach(element => { 
        if(element.finalMoveTransportTypeList) {
          let feeArr = [];
          element.finalMoveTransportTypeList.map(value => { 
            if(typeof value === 'string') { feeArr.push({"transportationTypeCode" : value}); }
            else { feeArr.push({"transportationTypeCode" : value.transportationTypeCode}); }
          });
          element.finalMoveTransportTypeList = feeArr;
        }
      });
      this.updateData$ = this.finalMoveService.updateFinalMove(this.benefitId, this.fmId, requestObj).subscribe(response => {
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
      let feeCodeList = requestObj.finalMoveTransportationList;
      feeCodeList.forEach(element => { 
        if(element.finalMoveTransportTypeList) {
          let feeArr = [];
          element.finalMoveTransportTypeList.map(value => { 
            if(typeof value === 'string') { feeArr.push({"transportationTypeCode" : value}); }
            else { feeArr.push({"transportationTypeCode" : value.transportationTypeCode}); }
          });
          element.finalMoveTransportTypeList = feeArr;
        }
      });
      this.saveData$ = this.finalMoveService.saveFinalMove(this.benefitId,requestObj).subscribe(response => {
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

  back() {
    //this.router.navigateByUrl(`/policy/edit/policybenefits?id=${this.companyId}`);
    super.back();
  }

  setFormData(obj) {
    //Transportation Tab
    this.ltTransportationObj.param = this.ltTransportationObj
                              .setBenefitCheckboxes(obj, 'transportationInd', 'transportationEmpTypeInd', 'transportationHomeTypeInd').param;

    this.transportationTabs = this.ltTransportationObj.perform(this.ltTransportationObj.param);

    //Lodging Tab
    this.ltLodgingObj.param = this.ltLodgingObj
                              .setBenefitCheckboxes(obj, 'lodgingInd', 'lodgingEmpTypeInd', 'lodgingHomeTypeInd').param;

    this.lodgingTabs = this.ltLodgingObj.perform(this.ltLodgingObj.param);

    //Meal Tab
    this.ltMealsObj.param = this.ltMealsObj
                              .setBenefitCheckboxes(obj, 'mealsInd', 'mealsEmpTypeInd', 'mealsHomeTypeInd').param;

    this.mealsTabs = this.ltMealsObj.perform(this.ltMealsObj.param);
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

    if(this.fmDataSub$)
      this.fmDataSub$.unsubscribe();
  }

}
