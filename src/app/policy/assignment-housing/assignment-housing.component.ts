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

* Description: This component is used for saving language training

* Author: Adesh

* Date: Feb 11, 2021

*/

@Component({
  selector: 'app-assignment-housing',
  templateUrl: './assignment-housing.component.html',
  styleUrls: ['./assignment-housing.component.css']
})
export class AssignmentHousingComponent extends BaseComponent implements OnInit, OnDestroy {

  // Variables Declaration
  policyInfo: any;
  requestObj = {};
  chkEnum = CommonConstants.CHKBoxType;
  actionType = CommonConstants.ActionType;
  parentForm = 'assignmentHousingCompSpons';

  employeeType: string;   // CURREMP|NEWHIRE|BOTHEQUL|BOTHDIFF
  homeOwnerType: string;  // HOMEOWNR|RENTER|BOTHEQUL|BOTHDIFF
  grossup: string;
  reimbursementBy: string;

  // Tabs List
  assignHousingTabs = [];
  securityDepositTabs = [];
  finderFeeTabs = [];

  // Classes
  ltAssignHosuingObj: TabFactory;
  ltSecurityDepositObj: TabFactory;
  ltFinderFeeObj: TabFactory;

  // Pass data to child components
  notify: Subject<boolean> = new Subject();

  // Subscription
  policyDataSub$: Subscription;
  saveData$: Subscription;
  get$: Subscription;
  data$: Subscription;

  // Tab Data List
  assignHousingFormDataList = [];
  finderFeeFormDataList = [];
  securityDepositFormDataList = [];
  
  // Constructor
  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private ngxService: NgxUiLoaderService) {

    super(router, fb, policyService, navigationService);

    this.ltAssignHosuingObj = new TabFactory();
    this.ltFinderFeeObj = new TabFactory();
    this.ltSecurityDepositObj = new TabFactory();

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
    this.formObj = this.fb.group({
      housingInd: [],
      housingEmpTypeInd: [],
      housingHomeTypeInd: [],
      housingList: [],
      secDepInd: [],
      secDepEmpTypeInd: [],
      secDepHomeTypeInd: [],
      secDepList: [],
      findFeeInd: [],
      findFeeEmpTypeInd: [],
      findFeeHomeTypeInd: [],
      findFeeList: [],
      assignmentHousingCompSponsComment: []
    });
  }

  // Assignment Housing Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  assignHousingCheckBoxes_onChange(e, btnId) {
    this.assignHousingTabs = this.checkBoxes_onChange(e, btnId, this.ltAssignHosuingObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('housingList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('housingList', null);
    }
  }

  // Finder Fee Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  finderFeeCheckBoxes_onChange(e, btnId) {
    this.finderFeeTabs = this.checkBoxes_onChange(e, btnId, this.ltFinderFeeObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('findFeeList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('findFeeList', null);
    }
  }

  // Security Deposit Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  securityDepositCheckBoxes_onChange(e, btnId) {
    this.securityDepositTabs = this.checkBoxes_onChange(e, btnId, this.ltSecurityDepositObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('secDepList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('secDepList', null);
    }
  }

  save(actionType) {

    this.assignHousingFormDataList = [];
    this.finderFeeFormDataList = [];
    this.securityDepositFormDataList = [];

    this.resetValidation(this.ltAssignHosuingObj, this.ltFinderFeeObj, this.ltSecurityDepositObj);
    this.notify.next(true);

    this.saveData(actionType);
  }

  saveData(actionType) {

    this.formObj.get('housingList').patchValue(this.assignHousingFormDataList);
    this.formObj.get('findFeeList').patchValue(this.finderFeeFormDataList);
    this.formObj.get('secDepList').patchValue(this.securityDepositFormDataList);

    this.policyInfo = super.setPolicyStatus(this.policyInfo);

    // Validate All Tabs data (Mar 10)
    let isFormValid = this.isFormValid(this.formObj, this.ltAssignHosuingObj, this.ltFinderFeeObj, this.ltSecurityDepositObj);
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
      'assignmentHousingCompSpons': isFormEmpty ? null : this.formObj.value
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


  getAssignHousingFormData(formData) {
    this.assignHousingFormDataList.push(formData);
  }

  getFinderFeeFormData(formData) {
    this.finderFeeFormDataList.push(formData);
  }

  getSecurityDepositFormData(formData) {
    this.securityDepositFormDataList.push(formData);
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
      //Assignment Tab
      this.ltAssignHosuingObj.param = this.ltAssignHosuingObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'housingInd', 'housingEmpTypeInd', 'housingHomeTypeInd').param;

      this.assignHousingTabs = this.ltAssignHosuingObj.perform(this.ltAssignHosuingObj.param);

      //Security Deposit Tab
      this.ltSecurityDepositObj.param = this.ltSecurityDepositObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'secDepInd', 'secDepEmpTypeInd', 'secDepHomeTypeInd').param;

      this.securityDepositTabs = this.ltSecurityDepositObj.perform(this.ltSecurityDepositObj.param);

      //Finder Fee Tab
      this.ltFinderFeeObj.param = this.ltFinderFeeObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'findFeeInd', 'findFeeEmpTypeInd', 'findFeeHomeTypeInd').param;

      this.finderFeeTabs = this.ltFinderFeeObj.perform(this.ltFinderFeeObj.param);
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
