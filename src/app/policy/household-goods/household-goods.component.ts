import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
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

* Date: Mar 03, 2021

*/

@Component({
  selector: 'app-household-goods',
  templateUrl: './household-goods.component.html',
  styleUrls: ['./household-goods.component.css']
})
export class HouseholdGoodsComponent extends BaseComponent implements OnInit, OnDestroy {

  // Variables Declaration
  policyInfo: any;
  requestObj = {};
  chkEnum = CommonConstants.CHKBoxType;
  actionType = CommonConstants.ActionType;
  parentForm = 'houseHoldGoods';

  employeeType: string;   // CURREMP|NEWHIRE|BOTHEQUL|BOTHDIFF
  homeOwnerType: string;  // HOMEOWNR|RENTER|BOTHEQUL|BOTHDIFF

  // Tabs List
  usDomesticVanlineShipmentTabs = [];
  autoShipmentTabs = [];
  selfMoveTabs = [];
  airShipmentTabs = [];
  seaShipmentTabs = [];
  nonUSInlandShipmentTabs = [];
  permanentStorageTabs = [];
  discardAndDonateTabs = [];
  //internationalMoverShipmentTabs = [];
  householdGoodsInsuranceTabs = [];
  petShipmentTabs = [];

  // Classes
  usDomesticVanlineShipmentObj: TabFactory;
  autoShipmentObj: TabFactory;
  selfMoveObj: TabFactory;
  airShipmentObj: TabFactory;
  seaShipmentObj: TabFactory;
  nonUSInlandShipmentObj: TabFactory;
  permanentStorageObj: TabFactory;
  discardAndDonateObj: TabFactory;
  //internationalMoverShipmentObj: TabFactory;
  householdGoodsInsuranceObj: TabFactory;
  petShipmentObj: TabFactory;

  // Pass data to child components
  notify: Subject<boolean> = new Subject();

  // Subscription
  policyDataSub$: Subscription;
  saveData$: Subscription;
  get$: Subscription;
  data$: Subscription;

  // Tab Data List
  usDomesticVanlineShipmentDataList = [];
  autoShipmentDataList = [];
  selfMoveDataList = [];
  airShipmentDataList = [];
  seaShipmentDataList = [];
  nonUSInlandShipmentDataList = [];
  petShipmentDataList = [];
  permanentStorageDataList = [];
  discardAndDonateDataList = [];
  //internationalMoverShipmentDataList = [];
  householdGoodsInsuranceDataList = [];

  // These variable will show/hide HouseHold Goods Insurance checkbox
  showHHGOnUSDomestic = false;
  showHHGOnAutoShipment = false;

  // Constructor
  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private ngxService: NgxUiLoaderService) {

    super(router, fb, policyService, navigationService);

    this.usDomesticVanlineShipmentObj = new TabFactory();
    this.autoShipmentObj = new TabFactory();
    this.selfMoveObj = new TabFactory();
    this.airShipmentObj = new TabFactory();
    this.seaShipmentObj = new TabFactory();
    this.nonUSInlandShipmentObj = new TabFactory();
    this.permanentStorageObj = new TabFactory();
    this.discardAndDonateObj = new TabFactory();
    //this.internationalMoverShipmentObj = new TabFactory();
    this.householdGoodsInsuranceObj = new TabFactory();
    this.petShipmentObj = new TabFactory();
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
        vanline: [],
        houseHoldUSDomesticVanShipEmpTypeInd: [],
        houseHoldUSDomesticVanShipHomeTypeInd: [],
        usDomesticVanlineShipmentList: [],

        auto: [],
        houseHoldAutoShipmentEmpTypeInd: [],
        houseHoldAutoShipmentHomeTypeInd: [],
        autoShipmentList: [],

        selfMove: [],
        houseHoldSelfEmpTypeInd: [],
        houseHoldSelfMoveHomeTypeInd: [],
        selfMoveList: [],

        air: [],
        houseHoldAirShipmentEmpTypeInd: [],
        houseHoldAirShipmentHomeTypeInd: [],
        airShipmentList: [],

        sea: [],
        houseHoldSeaShipmentEmpTypeInd: [],
        houseHoldSeaShipmentHomeTypeInd: [],
        seaShipmentList: [],

        nonUsInland: [],
        nonUSInlandShipmentEmpTypeInd: [],
        nonUSInlandShipmentHomeTypeInd: [],
        nonUSInlandShipmentList: [],

        permStorage: [],
        permanentStorageEmpTypeInd: [],
        permanentStorageHomeTypeInd: [],
        permanentStorageList: [],

        pet: [],
        petShipmentEmpTypeInd: [],
        petShipmentHomeTypeInd: [],
        petShipmentList: [],

        discardDonate: [],
        discardDonateEmpTypeInd: [],
        discardDonateHomeTypeInd: [],
        discardDonateList: [],

        internationalMoverShipment: [],
        internationalMoverShipmentEmpTypeInd: [],
        internationalMoverShipmentHomeTypeInd: [],
        internationalMoverShipmentList: [],

        insurance: [],
        householdGoodsInsuranceEmpTypeInd: [],
        householdGoodsInsuranceHomeTypeInd: [],
        householdGoodsInsuranceList: [],

        householdGoodsComment: []
      });
    }

    save(actionType) {
    
      this.usDomesticVanlineShipmentDataList = [];
      this.autoShipmentDataList = [];
      this.selfMoveDataList = [];
      this.airShipmentDataList = [];
      this.seaShipmentDataList = [];
      this.nonUSInlandShipmentDataList = [];
      this.permanentStorageDataList = [];
      this.discardAndDonateDataList = [];
      //this.internationalMoverShipmentDataList = [];
      this.householdGoodsInsuranceDataList = [];
      this.petShipmentDataList = [];
      
      this.resetValidation(this.usDomesticVanlineShipmentObj, this.autoShipmentObj, this.selfMoveObj, this.airShipmentObj,
        this.seaShipmentObj, this.nonUSInlandShipmentObj, this.permanentStorageObj, this.discardAndDonateObj,
        this.householdGoodsInsuranceObj, this.petShipmentObj);  // Reset All Validation (Mar 10)
      this.notify.next(true);    
      
      this.saveData(actionType);
    }
  
    saveData(actionType) {
      
      this.formObj.get('usDomesticVanlineShipmentList').patchValue(this.usDomesticVanlineShipmentDataList);
      this.formObj.get('autoShipmentList').patchValue(this.autoShipmentDataList);  
      this.formObj.get('selfMoveList').patchValue(this.selfMoveDataList);
      this.formObj.get('airShipmentList').patchValue(this.airShipmentDataList);
      this.formObj.get('seaShipmentList').patchValue(this.seaShipmentDataList);
      this.formObj.get('nonUSInlandShipmentList').patchValue(this.nonUSInlandShipmentDataList);
      this.formObj.get('permanentStorageList').patchValue(this.permanentStorageDataList);
      this.formObj.get('petShipmentList').patchValue(this.petShipmentDataList);
      this.formObj.get('discardDonateList').patchValue(this.discardAndDonateDataList);
      //this.formObj.get('internationalMoverShipmentList').patchValue(this.internationalMoverShipmentDataList);  
      this.formObj.get('householdGoodsInsuranceList').patchValue(this.householdGoodsInsuranceDataList);  
      
      this.policyInfo = super.setPolicyStatus(this.policyInfo);
      
      // Validate All Tabs data (Mar 10)
      let isFormValid = this.isFormValid(this.formObj, this.usDomesticVanlineShipmentObj, this.autoShipmentObj, this.selfMoveObj, this.airShipmentObj,
        this.seaShipmentObj, this.nonUSInlandShipmentObj, this.permanentStorageObj, this.discardAndDonateObj,
        this.householdGoodsInsuranceObj, this.petShipmentObj);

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
        'houseHoldGoods': isFormEmpty ? null : this.formObj.value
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

      // Get Data from Service Endpoint
  getPolicyData(actionType) {
    this.get$ = this.policyService.getPolicy(this.companyId,this.benefitId).subscribe(response => {     
      this.ngxService.stop();
      if (actionType == this.actionType.Save) {
        this.policyService.setPolicyInfo(response);
        this.getPolicyInfo();
        this.commonService.successAlert(CommonConstants.Message.SavedSuccess);
      }
      else if(actionType == this.actionType.Next) {
        this.policyService.setPolicyInfo(response);
        super.next();
      }

      this.setFormData();
    });
  }

    vanlineCheckBoxes_onChange(e, btnId) {
      this.usDomesticVanlineShipmentTabs = this.checkBoxes_onChange(e, btnId, this.usDomesticVanlineShipmentObj);
      this.showHHGOnUSDomestic = false;
      // Set the Required Field Validation on Benefit checkbox event
      if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
        this.setFormValidator('usDomesticVanlineShipmentList', Validators.required);
      } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
        this.setFormValidator('usDomesticVanlineShipmentList', null);
      }
    }

    autoShipmentCheckBoxes_onChange(e, btnId) {
      this.autoShipmentTabs = this.checkBoxes_onChange(e, btnId, this.autoShipmentObj);
      this.showHHGOnAutoShipment = false;
      // Set the Required Field Validation on Benefit checkbox event
      if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
        this.setFormValidator('autoShipmentList', Validators.required);
      } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
        this.setFormValidator('autoShipmentList', null);
      }
    }

    selfMoveCheckBoxes_onChange(e, btnId) {
      this.selfMoveTabs = this.checkBoxes_onChange(e, btnId, this.selfMoveObj);
    
      // Set the Required Field Validation on Benefit checkbox event
      if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
        this.setFormValidator('selfMoveList', Validators.required);
      } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
        this.setFormValidator('selfMoveList', null);
      }
    }

    airShipmentCheckBoxes_onChange(e, btnId) {
      this.airShipmentTabs = this.checkBoxes_onChange(e, btnId, this.airShipmentObj);
    
      // Set the Required Field Validation on Benefit checkbox event
      if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
        this.setFormValidator('airShipmentList', Validators.required);
      } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
        this.setFormValidator('airShipmentList', null);
      }
    }

    seaShipmentCheckBoxes_onChange(e, btnId) {
      this.seaShipmentTabs = this.checkBoxes_onChange(e, btnId, this.seaShipmentObj);
    
      // Set the Required Field Validation on Benefit checkbox event
      if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
        this.setFormValidator('seaShipmentList', Validators.required);
      } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
        this.setFormValidator('seaShipmentList', null);
      }
    }

    nonUSInlandCheckBoxes_onChange(e, btnId) {
      this.nonUSInlandShipmentTabs = this.checkBoxes_onChange(e, btnId, this.nonUSInlandShipmentObj);
    
      // Set the Required Field Validation on Benefit checkbox event
      if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
        this.setFormValidator('nonUSInlandShipmentList', Validators.required);
      } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
        this.setFormValidator('nonUSInlandShipmentList', null);
      }
    }

    permanentStorageCheckBoxes_onChange(e, btnId) {
      this.permanentStorageTabs = this.checkBoxes_onChange(e, btnId, this.permanentStorageObj);
    
      // Set the Required Field Validation on Benefit checkbox event
      if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
        this.setFormValidator('permanentStorageList', Validators.required);
      } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
        this.setFormValidator('permanentStorageList', null);
      }
    }

    petShipmentCheckBoxes_onChange(e, btnId) {
      this.petShipmentTabs = this.checkBoxes_onChange(e, btnId, this.petShipmentObj);
    
      // Set the Required Field Validation on Benefit checkbox event
      if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
        this.setFormValidator('petShipmentList', Validators.required);
      } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
        this.setFormValidator('petShipmentList', null);
      }
    }

    discardDonateCheckBoxes_onChange(e, btnId) {
      this.discardAndDonateTabs = this.checkBoxes_onChange(e, btnId, this.discardAndDonateObj);
    
      // Set the Required Field Validation on Benefit checkbox event
      if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
        this.setFormValidator('discardDonateList', Validators.required);
      } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
        this.setFormValidator('discardDonateList', null);
      }
    }

    // internationMoverCheckBoxes_onChange(e, btnId) {
    //   this.internationalMoverShipmentTabs = this.checkBoxes_onChange(e, btnId, this.internationalMoverShipmentObj);
    
    //   // Set the Required Field Validation on Benefit checkbox event
    //   if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
    //     this.setFormValidator('internationalMoverShipmentList', Validators.required);
    //   } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
    //     this.setFormValidator('internationalMoverShipmentList', null);
    //   }
    // }

    insuranceCheckBoxes_onChange(e, btnId) {
      this.householdGoodsInsuranceTabs = this.checkBoxes_onChange(e, btnId, this.householdGoodsInsuranceObj);
    
      // Set the Required Field Validation on Benefit checkbox event
      if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
        this.setFormValidator('householdGoodsInsuranceList', Validators.required);
      } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
        this.setFormValidator('householdGoodsInsuranceList', null);
      }
    }

    getUSDomesticVanlineFormData(formData) {
      this.usDomesticVanlineShipmentDataList.push(formData);
    }

    getAutoShipmentFormData(formData) {
      this.autoShipmentDataList.push(formData);
    }

    getSelfMoveFormData(formData) {
      this.selfMoveDataList.push(formData);
    }

    getAirShipmentFormData(formData) {
      this.airShipmentDataList.push(formData);
    }

    getSeaShipmentFormData(formData) {
      this.seaShipmentDataList.push(formData);
    }

    getNonUSInlandFormData(formData) {
      this.nonUSInlandShipmentDataList.push(formData);
    }

    getPermanentStorageFormData(formData) {
      this.permanentStorageDataList.push(formData);
    }

    getPetShipmentFormData(formData) {
      this.petShipmentDataList.push(formData);
    }

    getDiscardAndDonateFormData(formData) {
      this.discardAndDonateDataList.push(formData);
    }

    // getInternationalMoverShipmentFormData(formData) {
    //   this.internationalMoverShipmentDataList.push(formData);
    // }

    getHouseHoldGoodsInsuranceFormData(formData) {
      this.householdGoodsInsuranceDataList.push(formData);
    }

  back() {
    //this.router.navigateByUrl(`/policy/edit/policybenefits?id=${this.companyId}`);
    super.back();
  }

  setFormData() {
    this.data$ = this.policyService.getPolicyInfo().subscribe(obj=> {      
      //Vanline Tab
      this.usDomesticVanlineShipmentObj.param = this.usDomesticVanlineShipmentObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'vanline', 'houseHoldUSDomesticVanShipEmpTypeInd', 'houseHoldUSDomesticVanShipHomeTypeInd').param;

      this.usDomesticVanlineShipmentTabs = this.usDomesticVanlineShipmentObj.perform(this.usDomesticVanlineShipmentObj.param);

      //Auto Shipment Tab
      this.autoShipmentObj.param = this.autoShipmentObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'auto', 'houseHoldAutoShipmentEmpTypeInd', 'houseHoldAutoShipmentHomeTypeInd').param;

      this.autoShipmentTabs = this.autoShipmentObj.perform(this.autoShipmentObj.param);

      //Self Move Tab
      this.selfMoveObj.param = this.selfMoveObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'selfMove', 'houseHoldSelfEmpTypeInd', 'houseHoldSelfMoveHomeTypeInd').param;

      this.selfMoveTabs = this.selfMoveObj.perform(this.selfMoveObj.param);

      //Air Shipment Tab
      this.airShipmentObj.param = this.airShipmentObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'air', 'houseHoldAirShipmentEmpTypeInd', 'houseHoldAirShipmentHomeTypeInd').param;

      this.airShipmentTabs = this.airShipmentObj.perform(this.airShipmentObj.param);

      //Sea Shipment Tab
      this.seaShipmentObj.param = this.seaShipmentObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'sea', 'houseHoldSeaShipmentEmpTypeInd', 'houseHoldSeaShipmentHomeTypeInd').param;

      this.seaShipmentTabs = this.seaShipmentObj.perform(this.seaShipmentObj.param);

      //Non US Inland Tab
      this.nonUSInlandShipmentObj.param = this.nonUSInlandShipmentObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'nonUsInland', 'nonUSInlandShipmentEmpTypeInd', 'nonUSInlandShipmentHomeTypeInd').param;

      this.nonUSInlandShipmentTabs = this.nonUSInlandShipmentObj.perform(this.nonUSInlandShipmentObj.param);

      //Permanent Storage Tab
      this.permanentStorageObj.param = this.permanentStorageObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'permStorage', 'permanentStorageEmpTypeInd', 'permanentStorageHomeTypeInd').param;

      this.permanentStorageTabs = this.permanentStorageObj.perform(this.permanentStorageObj.param);

      //Pet Shipment Tab
      this.petShipmentObj.param = this.petShipmentObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'pet', 'petShipmentEmpTypeInd', 'petShipmentHomeTypeInd').param;

      this.petShipmentTabs = this.petShipmentObj.perform(this.petShipmentObj.param);

      //Discard And Donate Tab
      this.discardAndDonateObj.param = this.discardAndDonateObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'discardDonate', 'discardDonateEmpTypeInd', 'discardDonateHomeTypeInd').param;

      this.discardAndDonateTabs = this.discardAndDonateObj.perform(this.discardAndDonateObj.param);

      //HouseHold Goods Insurance Tab
      this.householdGoodsInsuranceObj.param = this.householdGoodsInsuranceObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'insurance', 'householdGoodsInsuranceEmpTypeInd', 'householdGoodsInsuranceHomeTypeInd').param;

      this.householdGoodsInsuranceTabs = this.householdGoodsInsuranceObj.perform(this.householdGoodsInsuranceObj.param);
    });
  }

  onUSDomesticVanlineShipmentChange(data: any) {    
    setTimeout(() => {
      this.showHHGOnUSDomestic = data;
    });
  }

  onAutoShipmentChange(data: any) {    
    setTimeout(() => {
      this.showHHGOnAutoShipment = data;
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
    
    if(this.get$)
      this.get$.unsubscribe();

    if(this.saveData$)
      this.saveData$.unsubscribe();

    if(this.data$)
      this.data$.unsubscribe();
  }

}
