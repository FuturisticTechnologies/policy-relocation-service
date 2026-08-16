import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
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
import { PolicyBenefitCategoryService } from '@app/policy/policy-benefit-category/policy-benefit-category.service';
import { LanguageTrainingService } from './language-training.service';

/*

* Description: This component is used for saving language training

* Author: Adesh

* Date: Feb 11, 2021

*/

@Component({
  selector: 'app-language-training',
  templateUrl: './language-training.component.html',
  styleUrls: ['./language-training.component.css']
})
export class LanguageTrainingComponent extends BaseComponent implements OnInit, OnDestroy {

  // Variables Declaration
  policyInfo: any;
  requestObj = {};
  chkEnum = CommonConstants.CHKBoxType;
  actionType = CommonConstants.ActionType;
  parentForm = 'languageTraining';
  ctId: number;

  employeeType: string;   // CURREMP|NEWHIRE|BOTHEQUL|BOTHDIFF
  homeOwnerType: string;  // HOMEOWNR|RENTER|BOTHEQUL|BOTHDIFF

  // Tabs List
  employeeTabs = [];
  familyTabs = [];

  // Classes
  ltEmployeeObj: TabFactory;
  ltFamilyObj: TabFactory;

  // Pass data to child components
  notify: Subject<boolean> = new Subject();

  // Subscription
  policyDataSub$: Subscription;
  saveData$: Subscription;
  get$: Subscription;
  data$: Subscription;
  routeSub$: Subscription;
  dupDataSub$: Subscription;
  updateData$: Subscription;

  // Tab Data List
  employeeFormDataList = [];
  familyFormDataList = [];  

  // Constructor
  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private ngxService: NgxUiLoaderService,
    public policyBenefitCategoryService: PolicyBenefitCategoryService,
    private languageTrainingService: LanguageTrainingService,
    private activateRoute: ActivatedRoute) {

    super(router, fb, policyService, navigationService);

    this.ltEmployeeObj = new TabFactory();
    this.ltFamilyObj = new TabFactory();
  }

  ngOnInit(): void {
    this.createMainForm();
    this.getRouteParams();
  }

  getRouteParams() {
    this.routeSub$ = this.activateRoute.queryParams.subscribe(params => {
      this.companyId = parseInt(params['id']) | 0;
      this.benefitId = parseInt(params['bid']) | 0;
      this.ctId = parseInt(params['sbid']) | 0;
    });

    this.getPolicyInfo();

    if(this.ctId)
      this.getLanguageTrainingInfo();
  }

  getLanguageTrainingInfo() {
    this.dupDataSub$ = this.languageTrainingService.getLanguageTraining(this.benefitId,this.ctId).subscribe(response => {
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
    this.formObj = this.fb.group({
      employeeInd: [],
      familyInd: [],
      langEmployeeEmpTypeInd: [],
      langEmployeeHomeTypeInd: [],
      langFamilyEmpTypeInd: [],
      langFamilyHomeTypeInd: [],
      languageTrainingEmployeeList: [],
      languageTrainingFamilyList: [],
      benefitComment: [],
      benefitCode: ['LANGTRAIN'],
      benefitTypeCode: ['PDT']
    });

  }

  // Language Training Employee Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  empCheckBoxes_onChange(e, btnId) {
    this.employeeTabs = this.checkBoxes_onChange(e, btnId, this.ltEmployeeObj);
    
    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('languageTrainingEmployeeList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
      this.setFormValidator('languageTrainingEmployeeList', null);
    }
  }

  // Language Training Family Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  familyCheckBoxes_onChange(e, btnId) {
    this.familyTabs = this.checkBoxes_onChange(e, btnId, this.ltFamilyObj);

    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('languageTrainingFamilyList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('languageTrainingFamilyList', null);
    }
  }

  save(actionType) {
    
    this.employeeFormDataList = [];
    this.familyFormDataList = [];
    
    this.resetValidation(this.ltEmployeeObj, this.ltFamilyObj);  // Reset All Validation (Mar 10)
    this.notify.next(true);    
    
    this.saveData(actionType);
  }

  saveData(actionType) {
    
    this.formObj.get('languageTrainingEmployeeList').patchValue(this.employeeFormDataList);
    this.formObj.get('languageTrainingFamilyList').patchValue(this.familyFormDataList);    
    
    //this.policyInfo = super.setPolicyStatus(this.policyInfo);
    
    // Validate All Tabs data (Mar 10)
    let isFormValid = this.isFormValid(this.formObj, this.ltEmployeeObj, this.ltFamilyObj);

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
    if(this.ctId) {
      requestObj.updatedBy = currentEmp.empId;
      this.updateData$ = this.languageTrainingService.updateLanguageTraining(this.benefitId, this.ctId, requestObj).subscribe(response => {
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
      this.saveData$ = this.languageTrainingService.saveLanguageTraining(this.benefitId,requestObj).subscribe(response => {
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
  getEmployeeFormData(formData) {    
    this.employeeFormDataList.push(formData);
  }

  // Get data from child component using Emit event
  getFamilyFormData(formData) {    
    this.familyFormDataList.push(formData);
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
      //Employee Tab
      this.ltEmployeeObj.param = this.ltEmployeeObj
                                .setBenefitCheckboxes(obj, 'employeeInd', 'langEmployeeEmpTypeInd', 'langEmployeeHomeTypeInd').param;

      this.employeeTabs = this.ltEmployeeObj.perform(this.ltEmployeeObj.param);

      //Family Tab
      this.ltFamilyObj.param = this.ltFamilyObj
                                .setBenefitCheckboxes(obj, 'familyInd', 'langFamilyEmpTypeInd', 'langFamilyHomeTypeInd').param;

      this.familyTabs = this.ltFamilyObj.perform(this.ltFamilyObj.param);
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

    if(this.dupDataSub$)
      this.dupDataSub$.unsubscribe();

    if(this.routeSub$)
      this.routeSub$.unsubscribe();

    if(this.updateData$)
      this.updateData$.unsubscribe();
  }
}

