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

// Data Import
import { TransportationTypeList, FrequencyTypeList } from '@app/policy/data';

/*

* Description: This component is used for saving Ongoing Payments & Reimburssments.

* Author: Vinit

* Date: March 8, 2021

*/

@Component({
  selector: 'app-ongoing-payments-reimb',
  templateUrl: './ongoing-payments-reimb.component.html',
  styleUrls: ['./ongoing-payments-reimb.component.css']
})
export class OngoingPaymentsReimbComponent extends BaseComponent implements OnInit, OnDestroy {

  // Variables Declaration
  policyInfo: any;
  requestObj = {};
  chkEnum = CommonConstants.CHKBoxType;
  actionType = CommonConstants.ActionType;
  parentForm = 'ongoingPayment';

  employeeType: string;   // CURREMP|NEWHIRE|BOTHEQUL|BOTHDIFF
  homeOwnerType: string;  // HOMEOWNR|RENTER|BOTHEQUL|BOTHDIFF

  // Tabs List
  colaTabs = [];
  perdiemTabs = [];
  mobilityTabs = [];
  transportationTabs = [];
  housingTabs = [];
  homeTabs = [];
  furnitureTabs = [];
  hardshipTabs = [];
  bankingTabs = [];
  atseaTabs = [];
  commuterTabs = [];
  differentialTabs = [];
  goodsTabs = [];
  homeleaveTabs = [];
  homeretentionTabs = [];
  housekeepingTabs = [];
  utilityTabs = [];
  otherTabs = [];
  
  // Classes
  ltColaObj: TabFactory;
  ltPerdiemObj: TabFactory;
  ltMobilityObj: TabFactory;
  ltTransportationObj: TabFactory;
  ltHousingObj: TabFactory;
  ltHomeObj: TabFactory;
  ltFurnitureObj: TabFactory;
  ltHardshipObj: TabFactory;
  ltBankingObj: TabFactory;
  ltAtseaObj: TabFactory;
  ltCommuterObj: TabFactory;
  ltDifferentialObj: TabFactory;
  ltGoodsObj: TabFactory;
  ltHomeleaveObj: TabFactory;
  ltHomeretentionObj: TabFactory;
  ltHousekeepingObj: TabFactory;
  ltUtilityObj: TabFactory;
  ltOtherObj: TabFactory;

  // Pass data to child components
  notify: Subject<boolean> = new Subject();

  // Subscription
  policyDataSub$: Subscription;
  saveData$: Subscription;
  get$: Subscription;
  data$: Subscription;

  // Tab Data List
  colaFormDataList = [];
  perdiemFormDataList = [];
  mobilityFormDataList = [];
  transportationFormDataList = [];
  housingFormDataList = [];
  homeFormDataList = [];
  furnitureFormDataList = [];
  hardshipFormDataList = [];
  bankingFormDataList = [];
  atseaFormDataList = [];
  commuterFormDataList = [];
  differentialFormDataList = [];
  goodsFormDataList = [];
  homeleaveFormDataList = [];
  homeretentionFormDataList = [];
  housekeepingFormDataList = [];
  utilityFormDataList = [];
  otherFormDataList = [];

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

      this.ltColaObj = new TabFactory();
      this.ltPerdiemObj = new TabFactory();
      this.ltMobilityObj = new TabFactory();
      this.ltTransportationObj = new TabFactory();
      this.ltHousingObj = new TabFactory();
      this.ltHomeObj = new TabFactory();
      this.ltFurnitureObj = new TabFactory();
      this.ltHardshipObj = new TabFactory();
      this.ltBankingObj = new TabFactory();
      this.ltAtseaObj = new TabFactory();
      this.ltCommuterObj = new TabFactory();
      this.ltDifferentialObj = new TabFactory();
      this.ltGoodsObj = new TabFactory();
      this.ltHomeleaveObj = new TabFactory();
      this.ltHomeretentionObj = new TabFactory();
      this.ltHousekeepingObj = new TabFactory();
      this.ltUtilityObj = new TabFactory();
      this.ltOtherObj = new TabFactory();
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
      colaInd: [],
      colaEmpTypeInd: [],
      colaHomeTypeInd: [],
      colaList: [],

      perdiemInd: [],
      perdiemEmpTypeInd: [],
      perdiemHomeTypeInd: [],
      perdiemList: [],

      mobilityPremiumInd: [],
      mobilityPremiumEmpTypeInd: [],
      mobilityPremiumHomeTypeInd: [],
      mobilityPremiumList: [],

      transportationAllowanceInd: [],
      transportationAllowanceEmpTypeInd: [],
      transportationAllowanceHomeTypeInd: [],
      transportationAllowanceList: [],

      housingAllowanceInd: [],
      housingAllowanceEmpTypeInd: [],
      housingAllowanceHomeTypeInd: [],
      housingAllowanceList: [],

      homeMaintananceAllowance: [],
      homeMaintananceAllowanceEmpTypeInd: [],
      homeMaintananceAllowanceHomeTypeInd: [],
      homeMaintananceAllowanceList: [],

      furnitureAllowance: [],
      furnitureAllowanceEmpTypeInd: [],
      furnitureAllowanceHomeTypeInd: [],
      furnitureAllowanceList: [],

      hardshipAllowance: [],
      hardshipAllowanceEmpTypeInd: [],
      hardshipAllowanceHomeTypeInd: [],
      hardshipAllowanceList: [],

      bankingAllowance: [],
      bankingAllowanceEmpTypeInd: [],
      bankingAllowanceHomeTypeInd: [],
      bankingAllowanceList: [],

      seaAllowance: [],
      seaAllowanceEmpTypeInd: [],
      seaAllowanceHomeTypeInd: [],
      seaAllowanceList: [],

      commuterAllowance: [],
      commuterAllowanceEmpTypeInd: [],
      commuterAllowanceHomeTypeInd: [],
      commuterAllowanceList: [],

      differentialAllowance: [],
      differentialAllowanceEmpTypeInd: [],
      differentialAllowanceHomeTypeInd: [],
      differentialAllowanceList: [],

      goodsServiceAllowance: [],
      goodsServiceAllowanceEmpTypeInd: [],
      goodsServiceAllowanceHomeTypeInd: [],
      goodsServiceAllowanceList: [],

      homeLeaveAllowance: [],
      homeLeaveAllowanceEmpTypeInd: [],
      homeLeaveAllowanceHomeTypeInd: [],
      homeLeaveAllowanceList: [],

      homeRetentionAllowance: [],
      homeRetentionAllowanceEmpTypeInd: [],
      homeRetentionAllowanceHomeTypeInd: [],
      homeRetentionAllowanceList: [],

      housekeepingAllowance: [],
      housekeepingAllowanceEmpTypeInd: [],
      housekeepingAllowanceHomeTypeInd: [],
      housekeepingAllowanceList: [],

      utilityAllowance: [],
      utilityAllowanceEmpTypeInd: [],
      utilityAllowanceHomeTypeInd: [],
      utilityAllowanceList: [],

      otherOngoingAllowance:[],
      otherOngoingAllowanceEmpTypeInd: [],
      otherOngoingAllowanceHomeTypeInd: [],
      otherOngoingAllowanceList: [],

      ongoingPaymentsComment: []
    });
  }

  // Ongoing Miscllenious Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  colaCheckBoxes_onChange(e, btnId) {
    this.colaTabs = this.checkBoxes_onChange(e, btnId, this.ltColaObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('colaList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('colaList', null);
    }
  }

  // Ongoing Lumpsum Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  perdiemCheckBoxes_onChange(e, btnId) {    
    this.perdiemTabs = this.checkBoxes_onChange(e, btnId, this.ltPerdiemObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('perdiemList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('perdiemList', null);
    }
  }

  // Ongoing Lease Break Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  mobilityCheckBoxes_onChange(e, btnId) {    
    this.mobilityTabs = this.checkBoxes_onChange(e, btnId, this.ltMobilityObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('mobilityPremiumList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('mobilityPremiumList', null);
    }
  }

  // OneTime Appliance Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  trpCheckBoxes_onChange(e, btnId) {    
    this.transportationTabs = this.checkBoxes_onChange(e, btnId, this.ltTransportationObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('transportationAllowanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('transportationAllowanceList', null);
    }
  }

  // OneTime Auto Registration Costs Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  housingCheckBoxes_onChange(e, btnId) {    
    this.housingTabs = this.checkBoxes_onChange(e, btnId, this.ltHousingObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('housingAllowanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('housingAllowanceList', null);
    }
  }

  // Ongoing Other One Time Payment Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  homeCheckBoxes_onChange(e, btnId) {    
    this.homeTabs = this.checkBoxes_onChange(e, btnId, this.ltHomeObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('homeMaintananceAllowanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('homeMaintananceAllowanceList', null);
    }
  }

  // Ongoing Other One Time Payment Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  furnitureCheckBoxes_onChange(e, btnId) {    
    this.furnitureTabs = this.checkBoxes_onChange(e, btnId, this.ltFurnitureObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('furnitureAllowanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('furnitureAllowanceList', null);
    }
  }

  // Ongoing Other One Time Payment Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  hardshipCheckBoxes_onChange(e, btnId) {    
    this.hardshipTabs = this.checkBoxes_onChange(e, btnId, this.ltHardshipObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('hardshipAllowanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('hardshipAllowanceList', null);
    }
  }

  // Ongoing Other One Time Payment Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  bankingCheckBoxes_onChange(e, btnId) {    
    this.bankingTabs = this.checkBoxes_onChange(e, btnId, this.ltBankingObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('bankingAllowanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('bankingAllowanceList', null);
    }
  }

  // Ongoing Other One Time Payment Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  atseaCheckBoxes_onChange(e, btnId) {    
    this.atseaTabs = this.checkBoxes_onChange(e, btnId, this.ltAtseaObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('seaAllowanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('seaAllowanceList', null);
    }
  }

  // Ongoing Other One Time Payment Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  commuterCheckBoxes_onChange(e, btnId) {    
    this.commuterTabs = this.checkBoxes_onChange(e, btnId, this.ltCommuterObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('commuterAllowanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('commuterAllowanceList', null);
    }
  }

  // Ongoing Other One Time Payment Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  diffCheckBoxes_onChange(e, btnId) {    
    this.differentialTabs = this.checkBoxes_onChange(e, btnId, this.ltDifferentialObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('differentialAllowanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('differentialAllowanceList', null);
    }
  }

  // Ongoing Other One Time Payment Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  goodsCheckBoxes_onChange(e, btnId) {    
    this.goodsTabs = this.checkBoxes_onChange(e, btnId, this.ltGoodsObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('goodsServiceAllowanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('goodsServiceAllowanceList', null);
    }
  }

  // Ongoing Other One Time Payment Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  homeleaveCheckBoxes_onChange(e, btnId) {    
    this.homeleaveTabs = this.checkBoxes_onChange(e, btnId, this.ltHomeleaveObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('homeLeaveAllowanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('homeLeaveAllowanceList', null);
    }
  }

  // Ongoing Other One Time Payment Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  homeretCheckBoxes_onChange(e, btnId) {    
    this.homeretentionTabs = this.checkBoxes_onChange(e, btnId, this.ltHomeretentionObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('homeRetentionAllowanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('homeRetentionAllowanceList', null);
    }
  }

  // Ongoing Other One Time Payment Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  housekeepingCheckBoxes_onChange(e, btnId) {    
    this.housekeepingTabs = this.checkBoxes_onChange(e, btnId, this.ltHousekeepingObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('housekeepingAllowanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('housekeepingAllowanceList', null);
    }
  }

  // Ongoing Other One Time Payment Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  utilityCheckBoxes_onChange(e, btnId) {    
    this.utilityTabs = this.checkBoxes_onChange(e, btnId, this.ltUtilityObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('utilityAllowanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('utilityAllowanceList', null);
    }
  }

  // Ongoing Other One Time Payment Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  otherCheckBoxes_onChange(e, btnId) {    
    this.otherTabs = this.checkBoxes_onChange(e, btnId, this.ltOtherObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('otherOngoingAllowanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('otherOngoingAllowanceList', null);
    }
  }

  save(actionType) {
    this.colaFormDataList = [];
    this.perdiemFormDataList = [];
    this.mobilityFormDataList = [];
    this.transportationFormDataList = [];
    this.housingFormDataList = [];
    this.homeFormDataList = [];
    this.furnitureFormDataList = [];
    this.hardshipFormDataList = [];
    this.bankingFormDataList = [];
    this.atseaFormDataList = [];
    this.commuterFormDataList = [];
    this.differentialFormDataList = [];
    this.goodsFormDataList = [];
    this.homeleaveFormDataList = [];
    this.homeretentionFormDataList = [];
    this.housekeepingFormDataList = [];
    this.utilityFormDataList = [];
    this.otherFormDataList = [];

    this.resetValidation(this.ltColaObj, 
                         this.ltPerdiemObj,
                         this.ltMobilityObj,
                         this.ltTransportationObj,
                         this.ltHousingObj,
                         this.ltHomeObj,
                         this.ltFurnitureObj,
                         this.ltHardshipObj,
                         this.ltBankingObj,
                         this.ltAtseaObj,
                         this.ltCommuterObj,
                         this.ltDifferentialObj,
                         this.ltGoodsObj,
                         this.ltHomeleaveObj,
                         this.ltHomeretentionObj,
                         this.ltHousekeepingObj,
                         this.ltUtilityObj,
                         this.ltOtherObj);  // Reset All Validation 

    this.notify.next(true);
    this.saveData(actionType);
  }

  saveData(actionType) {
    
    this.formObj.get('colaList').patchValue(this.colaFormDataList);
    this.formObj.get('perdiemList').patchValue(this.perdiemFormDataList);
    this.formObj.get('mobilityPremiumList').patchValue(this.mobilityFormDataList);
    this.formObj.get('transportationAllowanceList').patchValue(this.transportationFormDataList);
    this.formObj.get('housingAllowanceList').patchValue(this.housingFormDataList);
    this.formObj.get('homeMaintananceAllowanceList').patchValue(this.homeFormDataList);
    this.formObj.get('furnitureAllowanceList').patchValue(this.furnitureFormDataList);
    this.formObj.get('hardshipAllowanceList').patchValue(this.hardshipFormDataList);
    this.formObj.get('bankingAllowanceList').patchValue(this.bankingFormDataList);
    this.formObj.get('seaAllowanceList').patchValue(this.atseaFormDataList);
    this.formObj.get('commuterAllowanceList').patchValue(this.commuterFormDataList);
    this.formObj.get('differentialAllowanceList').patchValue(this.differentialFormDataList);
    this.formObj.get('goodsServiceAllowanceList').patchValue(this.goodsFormDataList);
    this.formObj.get('homeLeaveAllowanceList').patchValue(this.homeleaveFormDataList);
    this.formObj.get('homeRetentionAllowanceList').patchValue(this.homeretentionFormDataList);
    this.formObj.get('housekeepingAllowanceList').patchValue(this.housekeepingFormDataList);
    this.formObj.get('utilityAllowanceList').patchValue(this.utilityFormDataList);
    this.formObj.get('otherOngoingAllowanceList').patchValue(this.otherFormDataList);

    this.policyInfo = super.setPolicyStatus(this.policyInfo);
    
    // Validate All Tabs data (Mar 10)
    let isFormValid = this.isFormValid(this.formObj, this.ltColaObj, 
                                                    this.ltPerdiemObj,
                                                    this.ltMobilityObj,
                                                    this.ltTransportationObj,
                                                    this.ltHousingObj,
                                                    this.ltHomeObj,
                                                    this.ltFurnitureObj,
                                                    this.ltHardshipObj,
                                                    this.ltBankingObj,
                                                    this.ltAtseaObj,
                                                    this.ltCommuterObj,
                                                    this.ltDifferentialObj,
                                                    this.ltGoodsObj,
                                                    this.ltHomeleaveObj,
                                                    this.ltHomeretentionObj,
                                                    this.ltHousekeepingObj,
                                                    this.ltUtilityObj,
                                                    this.ltOtherObj);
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
      'ongoingPayment': isFormEmpty ? null : this.formObj.value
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

  getColaFormData(formData) { 
    this.colaFormDataList.push(formData);      
  }

  getPerdiemFormData(formData) {
    this.perdiemFormDataList.push(formData);
  }

  getMobilityFormData(formData) {
    this.mobilityFormDataList.push(formData);
  }

  getTransportationFormData(formData) {
    this.transportationFormDataList.push(formData);
  }

  getHousingFormData(formData) {
    this.housingFormDataList.push(formData);
  }

  getHomeFormData(formData) {
    this.homeFormDataList.push(formData);
  }

  getFurnitureFormData(formData) { 
    this.furnitureFormDataList.push(formData);      
  }

  getHardshipFormData(formData) {
    this.hardshipFormDataList.push(formData);
  }

  getBankingFormData(formData) {
    this.bankingFormDataList.push(formData);
  }

  getAtSeaFormData(formData) {
    this.atseaFormDataList.push(formData);
  }

  getCommuterFormData(formData) {
    this.commuterFormDataList.push(formData);
  }

  getDifferentialFormData(formData) {
    this.differentialFormDataList.push(formData);
  }

  getGoodsFormData(formData) { 
    this.goodsFormDataList.push(formData);      
  }

  getHomeLeaveFormData(formData) {
    this.homeleaveFormDataList.push(formData);
  }

  getHomeRetentionFormData(formData) {
    this.homeretentionFormDataList.push(formData);
  }

  getHouseKeepingFormData(formData) {
    this.housekeepingFormDataList.push(formData);
  }

  getUtilityFormData(formData) {
    this.utilityFormDataList.push(formData);
  }

  getOtherOngoingFormData(formData) {
    this.otherFormDataList.push(formData);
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
      //Cola Tab
      this.ltColaObj.param = this.ltColaObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'colaInd', 'colaEmpTypeInd', 'colaHomeTypeInd').param;

      this.colaTabs = this.ltColaObj.perform(this.ltColaObj.param);

      //PerDiem Tab
      this.ltPerdiemObj.param = this.ltPerdiemObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'perdiemInd', 'perdiemEmpTypeInd', 'perdiemHomeTypeInd').param;

      this.perdiemTabs = this.ltPerdiemObj.perform(this.ltPerdiemObj.param);

      //Mobility Premium Tab
      this.ltMobilityObj.param = this.ltMobilityObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'mobilityPremiumInd', 'mobilityPremiumEmpTypeInd', 'mobilityPremiumHomeTypeInd').param;

      this.mobilityTabs = this.ltMobilityObj.perform(this.ltMobilityObj.param);

      //Transportation Allowed Tab
      this.ltTransportationObj.param = this.ltTransportationObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'transportationAllowanceInd', 'transportationAllowanceEmpTypeInd', 'transportationAllowanceHomeTypeInd').param;

      this.transportationTabs = this.ltTransportationObj.perform(this.ltTransportationObj.param);

      //Housing Allowed Tab
      this.ltHousingObj.param = this.ltHousingObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'housingAllowanceInd', 'housingAllowanceEmpTypeInd', 'housingAllowanceHomeTypeInd').param;

      this.housingTabs = this.ltHousingObj.perform(this.ltHousingObj.param);

      //Home Maintainence Tab
      this.ltHomeObj.param = this.ltHomeObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'homeMaintananceAllowance', 'homeMaintananceAllowanceEmpTypeInd', 'homeMaintananceAllowanceHomeTypeInd').param;

      this.homeTabs = this.ltHomeObj.perform(this.ltHomeObj.param);

      //Furniture Allowance Tab
      this.ltFurnitureObj.param = this.ltFurnitureObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'furnitureAllowance', 'furnitureAllowanceEmpTypeInd', 'furnitureAllowanceHomeTypeInd').param;

      this.furnitureTabs = this.ltFurnitureObj.perform(this.ltFurnitureObj.param);

      //Hardship Allowance Tab
      this.ltHardshipObj.param = this.ltHardshipObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'hardshipAllowance', 'hardshipAllowanceEmpTypeInd', 'hardshipAllowanceHomeTypeInd').param;

      this.hardshipTabs = this.ltHardshipObj.perform(this.ltHardshipObj.param);

      //Banking Allowance Tab
      this.ltBankingObj.param = this.ltBankingObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'bankingAllowance', 'bankingAllowanceEmpTypeInd', 'bankingAllowanceHomeTypeInd').param;

      this.bankingTabs = this.ltBankingObj.perform(this.ltBankingObj.param);

      //Sea Allowance Tab
      this.ltAtseaObj.param = this.ltAtseaObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'seaAllowance', 'seaAllowanceEmpTypeInd', 'seaAllowanceHomeTypeInd').param;

      this.atseaTabs = this.ltAtseaObj.perform(this.ltAtseaObj.param);

      //Commuter Allowance Tab
      this.ltCommuterObj.param = this.ltCommuterObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'commuterAllowance', 'commuterAllowanceEmpTypeInd', 'commuterAllowanceHomeTypeInd').param;

      this.commuterTabs = this.ltCommuterObj.perform(this.ltCommuterObj.param);

      //Differential Allowance Tab
      this.ltDifferentialObj.param = this.ltDifferentialObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'differentialAllowance', 'differentialAllowanceEmpTypeInd', 'differentialAllowanceHomeTypeInd').param;

      this.differentialTabs = this.ltDifferentialObj.perform(this.ltDifferentialObj.param);

      //Goods Service Allowance Tab
      this.ltGoodsObj.param = this.ltGoodsObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'goodsServiceAllowance', 'goodsServiceAllowanceEmpTypeInd', 'goodsServiceAllowanceHomeTypeInd').param;

      this.goodsTabs = this.ltGoodsObj.perform(this.ltGoodsObj.param);

      //Home Leave Allowance Tab
      this.ltHomeleaveObj.param = this.ltHomeleaveObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'homeLeaveAllowance', 'homeLeaveAllowanceEmpTypeInd', 'homeLeaveAllowanceHomeTypeInd').param;

      this.homeleaveTabs = this.ltHomeleaveObj.perform(this.ltHomeleaveObj.param);

      //Home Retention Allowance Tab
      this.ltHomeretentionObj.param = this.ltHomeretentionObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'homeRetentionAllowance', 'homeRetentionAllowanceEmpTypeInd', 'homeRetentionAllowanceHomeTypeInd').param;

      this.homeretentionTabs = this.ltHomeretentionObj.perform(this.ltHomeretentionObj.param);

      //House Keeping Allowance Tab
      this.ltHousekeepingObj.param = this.ltHousekeepingObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'housekeepingAllowance', 'housekeepingAllowanceEmpTypeInd', 'housekeepingAllowanceHomeTypeInd').param;

      this.housekeepingTabs = this.ltHousekeepingObj.perform(this.ltHousekeepingObj.param);

      //Utility Allowance Tab
      this.ltUtilityObj.param = this.ltUtilityObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'utilityAllowance', 'utilityAllowanceEmpTypeInd', 'utilityAllowanceHomeTypeInd').param;

      this.utilityTabs = this.ltUtilityObj.perform(this.ltUtilityObj.param);

      //Other Ongoing Allowance Tab
      this.ltOtherObj.param = this.ltOtherObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'otherOngoingAllowance', 'otherOngoingAllowanceEmpTypeInd', 'otherOngoingAllowanceHomeTypeInd').param;

      this.otherTabs = this.ltOtherObj.perform(this.ltOtherObj.param);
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
