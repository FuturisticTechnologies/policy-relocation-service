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

// Data Import
import { TransportationTypeList, FrequencyTypeList } from '@app/policy/data';
import { Tab } from '../models/tab';
import Swal from "sweetalert2";

/*

* Description: This component is used for saving One Time Payments.

* Author: Vinit

* Date: March 5, 2021

*/

@Component({
  selector: 'app-one-time-payments-reimb',
  templateUrl: './one-time-payments-reimb.component.html',
  styleUrls: ['./one-time-payments-reimb.component.css']
})
export class OneTimePaymentsReimbComponent extends BaseComponent implements OnInit, OnDestroy {

  // Variables Declaration
  policyInfo: any;
  requestObj = {};
  chkEnum = CommonConstants.CHKBoxType;
  actionType = CommonConstants.ActionType;
  parentForm = 'oneTimePayment';

  employeeType: string;   // CURREMP|NEWHIRE|BOTHEQUL|BOTHDIFF
  homeOwnerType: string;  // HOMEOWNR|RENTER|BOTHEQUL|BOTHDIFF

  // Tabs List
  miscTabs = [];
  lumpsumTabs = [];
  leaseTabs = [];
  applianceTabs = [];
  autoTabs = [];
  otherTabs = [];
  autolossTabs = [];
  
  // Classes
  ltMiscObj: TabFactory;
  ltLumpsumObj: TabFactory;
  ltLeaseObj: TabFactory;
  ltApplianceObj: TabFactory;
  ltAutoObj: TabFactory;
  ltOtherObj: TabFactory;
  ltAutoLossObj: TabFactory;


  // Pass data to child components
  notify: Subject<boolean> = new Subject();

  // Subscription
  policyDataSub$: Subscription;
  saveData$: Subscription;
  get$: Subscription;
  data$: Subscription;

  // Tab Data List
  miscFormDataList = [];
  lumpsumFormDataList = [];
  leaseFormDataList = [];
  applianceFormDataList = [];
  autoFormDataList = [];
  otherFormDataList = [];
  autolossFormDataList = [];

  transportationTypeList = TransportationTypeList;
  tripFrequencyTypeList = FrequencyTypeList;
  
  // Constructor
  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private ngxService: NgxUiLoaderService ) { 

      super(router, fb, policyService, navigationService);

      this.ltMiscObj = new TabFactory();
      this.ltLumpsumObj = new TabFactory();
      this.ltLeaseObj = new TabFactory();
      this.ltApplianceObj = new TabFactory();
      this.ltAutoObj = new TabFactory();
      this.ltOtherObj = new TabFactory();
      this.ltAutoLossObj = new TabFactory();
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

        if(data.generalInfo.lumpSumInternPolicy=="LSUMONLY" || data.generalInfo.lumpSumInternPolicy=="LSUMPLUS") {
          
          this.formObj.get('lumpsum').patchValue(true);
          this.formObj.markAsTouched();
        }

        super.setParentFormData(this.parentForm); 
        this.setFormData();        
      }
    });
  }

  // This method is used to create Reactive Form.
  createMainForm() {
    this.formObj = this.fb.group( {
      id: [],
      miscRelocationAllowance: [],
      miscRelocationAllowanceEmpTypeInd: [],
      miscRelocationAllowanceHomeTypeInd: [],
      miscRelocationAllowanceList: [''],
      lumpsum: [''],
      lumpsumEmpTypeInd: [''],
      lumpsumHomeTypeInd: [''],
      lumpsumList: [''],
      leaseBreak: [''],
      leaseBreakEmpTypeInd: [],
      leaseBreakHomeTypeInd: [],
      leaseBreakList: [],
      applianceAllowance: [''],
      applianceAllowanceEmpTypeInd: [],
      applianceAllowanceHomeTypeInd: [],
      applianceAllowanceList: [],
      autoRegistrationCost: [''],
      autoRegistrationCostEmpTypeInd: [],
      autoRegistrationCostHomeTypeInd: [],
      autoRegistrationCostList: [],
      otherOneTimePayment: [''],
      otherOneTimePaymentEmpTypeInd: [],
      otherOneTimePaymentHomeTypeInd: [],
      otherOneTimePaymentList: [],
      oneTimePaymentComment: [''],
      autoLossOnSale: [],
      autoLossOnSaleEmpTypeInd: [],
      autoLossOnSaleHomeTypeInd: [],
      autoLossOnSaleList: []
    });
  }

  // OneTime Miscllenious Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  miscCheckBoxes_onChange(e, btnId) {
    this.miscTabs = this.checkBoxes_onChange(e, btnId, this.ltMiscObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('miscRelocationAllowanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('miscRelocationAllowanceList', null);
    }
  }

  // OneTime Lumpsum Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  lumpsumCheckBoxes_onChange(e, btnId) {    
    this.lumpsumTabs = this.checkBoxes_onChange(e, btnId, this.ltLumpsumObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('lumpsumList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('lumpsumList', null);
    }
  }

  // OneTime Lease Break Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  leaseCheckBoxes_onChange(e, btnId) {    
    this.leaseTabs = this.checkBoxes_onChange(e, btnId, this.ltLeaseObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('leaseBreakList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('leaseBreakList', null);
    }
  }

  // OneTime Appliance Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  applianceCheckBoxes_onChange(e, btnId) {    
    this.applianceTabs = this.checkBoxes_onChange(e, btnId, this.ltApplianceObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('applianceAllowanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('applianceAllowanceList', null);
    }
  }

  // OneTime Auto Registration Costs Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  autoCheckBoxes_onChange(e, btnId) {    
    this.autoTabs = this.checkBoxes_onChange(e, btnId, this.ltAutoObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('autoRegistrationCostList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('autoRegistrationCostList', null);
    }
  }

  // OneTime Other One Time Payment Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  otherCheckBoxes_onChange(e, btnId) {    
    this.otherTabs = this.checkBoxes_onChange(e, btnId, this.ltOtherObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('otherOneTimePaymentList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('otherOneTimePaymentList', null);
    }
  }

  // OneTime Other One Time Payment Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  autolossCheckBoxes_onChange(e, btnId) {    
    this.autolossTabs = this.checkBoxes_onChange(e, btnId, this.ltAutoLossObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('autoLossOnSaleList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('autoLossOnSaleList', null);
    }
  }

  save(actionType) {
    this.miscFormDataList = [];
    this.lumpsumFormDataList = [];
    this.leaseFormDataList = [];
    this.applianceFormDataList = [];
    this.autoFormDataList = [];
    this.otherFormDataList = [];
    this.autolossFormDataList = [];

    this.resetValidation(this.ltMiscObj,
                         this.ltLumpsumObj,
                         this.ltLeaseObj,
                         this.ltApplianceObj,
                         this.ltAutoObj,
                         this.ltOtherObj,
                         this.ltAutoLossObj);  // Reset All Validation 

    this.notify.next(true);
    this.saveData(actionType);
  }

  saveData(actionType) {
    
    this.formObj.get('miscRelocationAllowanceList').patchValue(this.miscFormDataList);
    this.formObj.get('lumpsumList').patchValue(this.lumpsumFormDataList);
    this.formObj.get('leaseBreakList').patchValue(this.leaseFormDataList);
    this.formObj.get('applianceAllowanceList').patchValue(this.applianceFormDataList);
    this.formObj.get('autoRegistrationCostList').patchValue(this.autoFormDataList);
    this.formObj.get('otherOneTimePaymentList').patchValue(this.otherFormDataList);
    this.formObj.get('autoLossOnSaleList').patchValue(this.autolossFormDataList);

    this.policyInfo = super.setPolicyStatus(this.policyInfo);
    
    // Validate All Tabs data (Mar 10)
    let isFormValid = this.isFormValid(this.formObj, this.ltMiscObj,
                                                    this.ltLumpsumObj,
                                                    this.ltLeaseObj,
                                                    this.ltApplianceObj,
                                                    this.ltAutoObj,
                                                    this.ltOtherObj,
                                                    this.ltAutoLossObj);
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
      'oneTimePayment': isFormEmpty ? null : this.formObj.value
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

  getMiscFormData(formData) { 
    this.miscFormDataList.push(formData);      
  }

  getLumpsumFormData(formData) {
    this.lumpsumFormDataList.push(formData);
  }

  getLeaseFormData(formData) {
    this.leaseFormDataList.push(formData);
  }

  getApplianceFormData(formData) {
    this.applianceFormDataList.push(formData);
  }

  getAutoFormData(formData) {
    this.autoFormDataList.push(formData);
  }

  getOtherFormData(formData) {
    this.otherFormDataList.push(formData);
  }

  getAutoLossFormData(formData) {
    this.autolossFormDataList.push(formData);
  }

  // Get Data from Service Endpoint
  getPolicyData(actionType) {
    this.get$ = this.policyService.getPolicy(this.companyId, this.benefitId).subscribe(response => {
      this.ngxService.stop();
      if (actionType == this.actionType.Save) {
        this.policyService.setPolicyInfo(response);
        this.getPolicyInfo();
        this.commonService.successAlert(CommonConstants.Message.SavedSuccess);
        //this.router.navigate(['/viewPolicy']);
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
      //Miscllenious Tab
      this.ltMiscObj.param = this.ltMiscObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'miscRelocationAllowance', 'miscRelocationAllowanceEmpTypeInd', 'miscRelocationAllowanceHomeTypeInd').param;

      this.miscTabs = this.ltMiscObj.perform(this.ltMiscObj.param);

      if(obj.generalInfo.lumpSumInternPolicy=="LSUMONLY" || obj.generalInfo.lumpSumInternPolicy=="LSUMPLUS") {
        
        //obj[this.parentForm]['lumpsum'] = true;        

        if(obj[this.parentForm] == null) {
          obj[this.parentForm] = {
            'lumpsum': true
          };
        }
        else
          obj[this.parentForm]['lumpsum'] = true;

        this.formObj.get('lumpsum').patchValue(true);
        this.formObj.markAsTouched();
      }

      //Lumpsum Tab
      this.ltLumpsumObj.param = this.ltLumpsumObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'lumpsum', 'lumpsumEmpTypeInd', 'lumpsumHomeTypeInd').param;

      this.lumpsumTabs = this.ltLumpsumObj.perform(this.ltLumpsumObj.param);

      //Lease break Tab
      this.ltLeaseObj.param = this.ltLeaseObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'leaseBreak', 'leaseBreakEmpTypeInd', 'leaseBreakHomeTypeInd').param;

      this.leaseTabs = this.ltLeaseObj.perform(this.ltLeaseObj.param);

      //Appliance Tab
      this.ltApplianceObj.param = this.ltApplianceObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'applianceAllowance', 'applianceAllowanceEmpTypeInd', 'applianceAllowanceHomeTypeInd').param;

      this.applianceTabs = this.ltApplianceObj.perform(this.ltApplianceObj.param);

      //Auto Tab
      this.ltAutoObj.param = this.ltAutoObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'autoRegistrationCost', 'autoRegistrationCostEmpTypeInd', 'autoRegistrationCostHomeTypeInd').param;

      this.autoTabs = this.ltAutoObj.perform(this.ltAutoObj.param);

      //Appliance Tab
      this.ltOtherObj.param = this.ltOtherObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'otherOneTimePayment', 'otherOneTimePaymentEmpTypeInd', 'otherOneTimePaymentHomeTypeInd').param;

      this.otherTabs = this.ltOtherObj.perform(this.ltOtherObj.param);

      //Auto Loss on Sale Tab
      this.ltAutoLossObj.param = this.ltAutoLossObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'autoLossOnSale', 'autoLossOnSaleEmpTypeInd', 'autoLossOnSaleHomeTypeInd').param;

      this.autolossTabs = this.ltAutoLossObj.perform(this.ltAutoLossObj.param);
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
