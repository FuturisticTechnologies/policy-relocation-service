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

* Description: This component is used for saving Compensation Services.

* Author: Vinit

* Date: Feb 09, 2021

*/

@Component({
  selector: 'app-compensation-services',
  templateUrl: './compensation-services.component.html',
  styleUrls: ['./compensation-services.component.css']
})
export class CompensationServicesComponent extends BaseComponent implements OnInit, OnDestroy {

  // Variables Declaration
  policyInfo: any;
  requestObj = {};
  chkEnum = CommonConstants.CHKBoxType;
  actionType = CommonConstants.ActionType;
  parentForm = 'compensationService';

  employeeType: string;   // CURREMP|NEWHIRE|BOTHEQUL|BOTHDIFF
  homeOwnerType: string;  // HOMEOWNR|RENTER|BOTHEQUL|BOTHDIFF

  // Tab Array List
  letterOfAssignmentList = [];
  costEstimateWithTaxList = [];
  costEstimateWithoutTaxList = [];
  balanceSheetsList = [];
  allowanceUpdateList = [];
  globalDataCollectionList = [];
  payrollInstructionList = [];

  // Factory
  letterOfAssignmentObj: TabFactory;
  costEstimateWithTaxObj: TabFactory;
  costEstimateWithoutTaxObj: TabFactory;
  balanceSheetObj: TabFactory;
  allowanceUpdateObj: TabFactory;
  globalDataCollectionObj: TabFactory;
  payrollInstructionObj: TabFactory;

  // Show Tabs
  letterOfAssignmentTabs = [];
  costEstimateWithTaxTabs = [];
  costEstimateWithoutTaxTabs = [];
  balanceSheetTabs = [];
  allowanceUpdateTabs = [];
  globalDataCollectionTabs = [];
  payrollInstructionTabs = [];  

  // Pass data to child components
  notify: Subject<boolean> = new Subject();

  // Subscription
  policyDataSub$: Subscription;
  saveData$: Subscription;
  get$: Subscription;
  data$: Subscription;

  // Constructor
  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private ngxService: NgxUiLoaderService) {

    super(router, fb, policyService, navigationService);

    this.letterOfAssignmentObj = new TabFactory();
    this.costEstimateWithTaxObj = new TabFactory();
    this.costEstimateWithoutTaxObj = new TabFactory();
    this.balanceSheetObj = new TabFactory();
    this.allowanceUpdateObj = new TabFactory();
    this.globalDataCollectionObj = new TabFactory();
    this.payrollInstructionObj = new TabFactory();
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

  createMainForm() {
    this.formObj = this.fb.group({
      letterOfAssignInd: [],
      letterOfAssignEmpTypeInd: [],
      letterOfAssignHomeTypeInd: [],
      letterOfAssignmentList: [],

      costEstWithTaxInd: [],
      costEstWithTaxEmpTypeInd: [],
      costEstWithTaxHomeTypeInd: [],
      costEstimateWithTaxList: [],

      costEstWithoutTaxInd: [],
      costEstWithoutTaxEmpTypeInd: [],
      costEstWithoutTaxHomeTypeInd: [],
      costEstimateWithoutTaxList: [],

      balanceSheetInd: [],
      balanceSheetEmpTypeInd: [],
      balanceSheetHomeTypeInd: [],
      balanceSheetsList: [],

      allowanceUpdateInd: [],
      allowanceUpdateEmpTypeInd: [],
      allowanceUpdateHomeTypeInd: [],
      allowanceUpdatesList: [],

      globalDataColInd: [],
      globalDataColEmpTypeInd: [],
      globalDataColHomeTypeInd: [],
      globalDataCollectionList: [],

      payrollInstructionInd: [],
      payrollInstructionEmpTypeInd: [],
      payrollInstructionHomeTypeInd: [],
      payrollInstructionsList: [],

      compensationServiceComment: []
    });
  }

  // Letter Of Assignment Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  letterOfAssignmentCheckBoxes_onChange(e, btnId) {
    this.letterOfAssignmentTabs = this.checkBoxes_onChange(e, btnId, this.letterOfAssignmentObj);    
  }

  // Cost Estiamte With Tax Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  costEstimateWithTaxCheckBoxes_onChange(e, btnId) {
    this.costEstimateWithTaxTabs = this.checkBoxes_onChange(e, btnId, this.costEstimateWithTaxObj);
  }

  // Cost Estimate Without Tax Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  costEstimateWithoutTaxCheckBoxes_onChange(e, btnId) {
    this.costEstimateWithoutTaxTabs = this.checkBoxes_onChange(e, btnId, this.costEstimateWithoutTaxObj);
  }

  // Balance Sheet Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  balanceSheetCheckBoxes_onChange(e, btnId) {
    this.balanceSheetTabs = this.checkBoxes_onChange(e, btnId, this.balanceSheetObj);
  }

  // Allowance Update Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  allowanceUpdateCheckBoxes_onChange(e, btnId) {
    this.allowanceUpdateTabs = this.checkBoxes_onChange(e, btnId, this.allowanceUpdateObj);
  }

  // Global Data Collection Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  globalDataCollectionCheckBoxes_onChange(e, btnId) {
    this.globalDataCollectionTabs = this.checkBoxes_onChange(e, btnId, this.globalDataCollectionObj);
  }

  // Payroll Instructions Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  payrollInstructionCheckBoxes_onChange(e, btnId) {
    this.payrollInstructionTabs = this.checkBoxes_onChange(e, btnId, this.payrollInstructionObj);
  }

  save(actionType) {

    this.letterOfAssignmentList = [];
    this.costEstimateWithTaxList = [];
    this.costEstimateWithoutTaxList = [];
    this.balanceSheetsList = [];
    this.allowanceUpdateList = [];
    this.globalDataCollectionList = [];
    this.payrollInstructionList = [];

    this.notify.next(true);

    this.saveData(actionType);
  }

  saveData(actionType) {

    this.formObj.get('letterOfAssignmentList').patchValue(this.letterOfAssignmentList);
    this.formObj.get('costEstimateWithTaxList').patchValue(this.costEstimateWithTaxList);
    this.formObj.get('costEstimateWithoutTaxList').patchValue(this.costEstimateWithoutTaxList);
    this.formObj.get('balanceSheetsList').patchValue(this.balanceSheetsList);
    this.formObj.get('allowanceUpdatesList').patchValue(this.allowanceUpdateList);
    this.formObj.get('globalDataCollectionList').patchValue(this.globalDataCollectionList);
    this.formObj.get('payrollInstructionsList').patchValue(this.payrollInstructionList);

    this.policyInfo = super.setPolicyStatus(this.policyInfo);

    // Validate All Tabs data (Mar 10)
    let isFormValid = this.isFormValid(this.formObj, this.letterOfAssignmentObj, this.costEstimateWithTaxObj, this.costEstimateWithoutTaxObj, 
      this.balanceSheetObj, this.allowanceUpdateObj, this.globalDataCollectionObj, this.payrollInstructionObj);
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

    const requestObj = {
      ...this.policyInfo,
      'compensationService': isFormEmpty ? null : this.formObj.value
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

  // Get data from child component using Emit event
  getLetterOfAssignmentFormData(formData) {
    this.letterOfAssignmentList.push(formData);
  }

  // Get data from child component using Emit event
  getCostEstimateWithTaxFormData(formData) {
    this.costEstimateWithTaxList.push(formData);
  }

  // Get data from child component using Emit event
  getCostEstimateWithoutTaxFormData(formData) {
    this.costEstimateWithoutTaxList.push(formData);
  }

  // Get data from child component using Emit event
  getBalanceSheetFormData(formData) {
    this.balanceSheetsList.push(formData);
  }

  // Get data from child component using Emit event
  getAllowanceUpdateFormData(formData) {
    this.allowanceUpdateList.push(formData);
  }

  // Get data from child component using Emit event
  getGlobalDataCollectionFormData(formData) {
    this.globalDataCollectionList.push(formData);
  }

  // Get data from child component using Emit event
  getPayrollInstrctionFormData(formData) {
    this.payrollInstructionList.push(formData);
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

  back() {
    //this.router.navigateByUrl(`/policy/edit/policybenefits?id=${this.companyId}`);
    super.back();
  }

  setFormData() {
    this.data$ = this.policyService.getPolicyInfo().subscribe(obj=> {      
      //Letter of Assignment Tab
      this.letterOfAssignmentObj.param = this.letterOfAssignmentObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'letterOfAssignInd', 'letterOfAssignEmpTypeInd', 'letterOfAssignHomeTypeInd').param;

      this.letterOfAssignmentTabs = this.letterOfAssignmentObj.perform(this.letterOfAssignmentObj.param);

      //Cost Estimate Tab
      this.costEstimateWithTaxObj.param = this.costEstimateWithTaxObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'costEstWithTaxInd', 'costEstWithTaxEmpTypeInd', 'costEstWithTaxHomeTypeInd').param;

      this.costEstimateWithTaxTabs = this.costEstimateWithTaxObj.perform(this.costEstimateWithTaxObj.param);

      //Cost Estimate Without Tax Tab
      this.costEstimateWithoutTaxObj.param = this.costEstimateWithoutTaxObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'costEstWithoutTaxInd', 'costEstWithoutTaxEmpTypeInd', 'costEstWithoutTaxHomeTypeInd').param;

      this.costEstimateWithoutTaxTabs = this.costEstimateWithoutTaxObj.perform(this.costEstimateWithoutTaxObj.param);

      //Balance Sheet Tab
      this.balanceSheetObj.param = this.balanceSheetObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'balanceSheetInd', 'balanceSheetEmpTypeInd', 'balanceSheetHomeTypeInd').param;

      this.balanceSheetTabs = this.balanceSheetObj.perform(this.balanceSheetObj.param);

      //Allowance Update Tab
      this.allowanceUpdateObj.param = this.allowanceUpdateObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'allowanceUpdateInd', 'allowanceUpdateEmpTypeInd', 'allowanceUpdateHomeTypeInd').param;

      this.allowanceUpdateTabs = this.allowanceUpdateObj.perform(this.allowanceUpdateObj.param);

      //Global Data Collection Tab
      this.globalDataCollectionObj.param = this.globalDataCollectionObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'globalDataColInd', 'globalDataColEmpTypeInd', 'globalDataColHomeTypeInd').param;

      this.globalDataCollectionTabs = this.globalDataCollectionObj.perform(this.globalDataCollectionObj.param);

      //Payroll Instruction Tab
      this.payrollInstructionObj.param = this.payrollInstructionObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'payrollInstructionInd', 'payrollInstructionEmpTypeInd', 'payrollInstructionHomeTypeInd').param;

      this.globalDataCollectionTabs = this.payrollInstructionObj.perform(this.payrollInstructionObj.param);
    });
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
