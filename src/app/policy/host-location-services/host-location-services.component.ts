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
* Description: This component is used for saving Destination Service
* Author: Vinit
* Date: March 21, 2021
*/

@Component({
  selector: 'app-host-location-services',
  templateUrl: './host-location-services.component.html',
  styleUrls: ['./host-location-services.component.css']
})
export class HostLocationServicesComponent extends BaseComponent implements OnInit, OnDestroy {

  // Variables Declaration
  policyInfo: any;
  requestObj = {};
  chkEnum = CommonConstants.CHKBoxType;
  actionType = CommonConstants.ActionType;
  parentForm = 'destinationServices';

  employeeType: string;   // CURREMP|NEWHIRE|BOTHEQUL|BOTHDIFF
  homeOwnerType: string;  // HOMEOWNR|RENTER|BOTHEQUL|BOTHDIFF

  
  //Tab Name Array
  airportTabs = [];
  areaTourTabs = [];
  autoRentalTabs = [];
  conciergeServicesTabs = [];
  departureServicesTabs = [];
  furnitureRentalTabs = [];
  healthClubTabs = [];
  schoolSearchTabs = [];
  settlingInServicesTabs = [];
  transitionAssistancesTabs = [];
  tuitionEducationTabs = [];

  // Classes
  airportTabObj: TabFactory;
  areaTourTabObj: TabFactory;
  autoRentalTabObj: TabFactory;
  conciergeServicesTabObj: TabFactory;
  departureServicesTabObj: TabFactory;
  furnitureRentalTabObj: TabFactory;
  healthClubTabObj: TabFactory;
  schoolSearchTabObj: TabFactory;
  settlingInServicesTabObj: TabFactory;
  transitionAssistancesTabObj: TabFactory;
  tuitionEducationTabObj: TabFactory;

  // Pass data to child components
  notify: Subject<boolean> = new Subject();

  // Subscription
  policyDataSub$: Subscription;
  saveData$: Subscription;
  get$: Subscription;
  data$: Subscription;

  // Tab Data List
  airportFormDataList = [];
  autoTourFormDataList = [];
  autoRentalFormDataList = [];
  conciergeFormDataList = [];
  departureFormDataList = [];
  furnitureFormDataList = [];
  healthFormDataList = [];
  schoolFormDataList = [];
  settlingFormDataList = [];
  transitionFormDataList = [];
  tuitionFormDataList = [];

  // Constructor
  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private ngxService: NgxUiLoaderService) { 
      super(router, fb, policyService, navigationService);

      this.airportTabObj = new TabFactory();
      this.areaTourTabObj = new TabFactory();
      this.autoRentalTabObj = new TabFactory();
      this.conciergeServicesTabObj = new TabFactory();
      this.departureServicesTabObj = new TabFactory();
      this.furnitureRentalTabObj = new TabFactory();
      this.healthClubTabObj = new TabFactory();
      this.schoolSearchTabObj = new TabFactory();
      this.settlingInServicesTabObj = new TabFactory();
      this.transitionAssistancesTabObj = new TabFactory();
      this.tuitionEducationTabObj = new TabFactory();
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
      airportPickupInd: [],
      airportPickupEmpTypeInd: [],
      airportPickupHomeTypeInd: [],
      airportPickupList: [],
      areaTour: [],
      areaTourEmpTypeInd: [],
      areaTourHomeTypeInd: [],
      areaTourList: [],
      autoRental: [],
      autoRentalEmpTypeInd: [],
      autoRentalHomeTypeInd: [],
      autoRentalList: [],
      conciergeServices: [],
      conciergeServicesEmpTypeInd: [],
      conciergeServicesHomeTypeInd: [],
      conciergeServicesList: [],
      departureServices: [],
      departureServicesEmpTypeInd: [],
      departureServicesHomeTypeInd: [],
      departureServicesList: [],
      furnitureServices:[],
      furnitureServicesEmpTypeInd: [],
      furnitureServicesHomeTypeInd: [],
      furnitureServicesList: [],
      healthClub: [],
      healthClubEmpTypeInd: [],
      healthClubHomeTypeInd: [],
      reimburseMembershipDuesList: [],
      schoolSearch: [],
      schoolSearchEmpTypeInd: [],
      schoolSearchHomeTypeInd: [''],
      schoolSearchList: [],
      settlingInServices: [],
      settlingInServicesEmpTypeInd: [],
      settlingInServicesHomeTypeInd: [''],
      settlingInServicesList: [],
      transAssist: [],
      transAssistEmpTypeInd: [],
      transAssistHomeTypeInd: [''],
      transAssistList: [],
      tuitionEducation: [],
      tuitionEducationEmpTypeInd: [],
      tuitionEducationHomeTypeInd: [''],
      tuitionEducationList: [],
      hostLocationServicesComment: []
    });
  }

  // Airport Pickup Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  airportCheckBoxes_onChange(e, btnId) {    
    this.airportTabs = this.checkBoxes_onChange(e, btnId, this.airportTabObj);

    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('airportPickupList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
      this.setFormValidator('airportPickupList', null);
    }
  }

  // Area Tour Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  areaTourCheckBoxes_onChange(e, btnId) {    
    this.areaTourTabs = this.checkBoxes_onChange(e, btnId, this.areaTourTabObj);

    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('areaTourList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
      this.setFormValidator('areaTourList', null);
    }
  }

  // Auto Rental During Assignment Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  autoRenterCheckBoxes_onChange(e, btnId) {    
    this.autoRentalTabs = this.checkBoxes_onChange(e, btnId, this.autoRentalTabObj);
    
    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('autoRentalList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
      this.setFormValidator('autoRentalList', null);
    }
  }

  // Concierge Services Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  conciergeServicesCheckBoxes_onChange(e, btnId) {    
    this.conciergeServicesTabs = this.checkBoxes_onChange(e, btnId, this.conciergeServicesTabObj);
    
    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('conciergeServicesList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
      this.setFormValidator('conciergeServicesList', null);
    }
  }

  // Departure Services Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  departureServicesCheckBoxes_onChange(e, btnId) {    
    this.departureServicesTabs = this.checkBoxes_onChange(e, btnId, this.departureServicesTabObj);
    
    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('departureServicesList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
      this.setFormValidator('departureServicesList', null);
    }
  }

  // Furniture Rental Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  furnitureRentalCheckBoxes_onChange(e, btnId) {    
    this.furnitureRentalTabs = this.checkBoxes_onChange(e, btnId, this.furnitureRentalTabObj);
    
    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('furnitureServicesList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
      this.setFormValidator('furnitureServicesList', null);
    }
  }

  // Health Club Dues Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  healthClubCheckBoxes_onChange(e, btnId) {    
    this.healthClubTabs = this.checkBoxes_onChange(e, btnId, this.healthClubTabObj);
    
    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('reimburseMembershipDuesList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
      this.setFormValidator('reimburseMembershipDuesList', null);
    }
  }

  // School Search Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  schoolSearchCheckBoxes_onChange(e, btnId) {    
    this.schoolSearchTabs = this.checkBoxes_onChange(e, btnId, this.schoolSearchTabObj);
    
    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('schoolSearchList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
      this.setFormValidator('schoolSearchList', null);
    }
  }

  // Settling In Services Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  settlingInServicesCheckBoxes_onChange(e, btnId) {    
    this.settlingInServicesTabs = this.checkBoxes_onChange(e, btnId, this.settlingInServicesTabObj);
    
    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('settlingInServicesList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
      this.setFormValidator('settlingInServicesList', null);
    }
  }

  // Transition Assistance Program Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  transitionAssistancesCheckBoxes_onChange(e, btnId) {    
    this.transitionAssistancesTabs = this.checkBoxes_onChange(e, btnId, this.transitionAssistancesTabObj);
    
    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('transAssistList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
      this.setFormValidator('transAssistList', null);
    }
  }

  // Tuition and Education Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  tuitionEducationCheckBoxes_onChange(e, btnId) {    
    this.tuitionEducationTabs = this.checkBoxes_onChange(e, btnId, this.tuitionEducationTabObj);
    
    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('tuitionEducationList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
      this.setFormValidator('tuitionEducationList', null);
    }
  }

  save(actionType) {
    
    this.airportFormDataList = [];
    this.autoTourFormDataList = [];
    this.autoRentalFormDataList = [];
    this.conciergeFormDataList = [];
    this.departureFormDataList = [];
    this.furnitureFormDataList = [];
    this.healthFormDataList = [];
    this.schoolFormDataList = [];
    this.settlingFormDataList = [];
    this.transitionFormDataList = [];
    this.tuitionFormDataList = [];
    
    this.resetValidation(this.airportTabObj, this.areaTourTabObj, this.autoRentalTabObj, this.conciergeServicesTabObj,
      this.departureServicesTabObj, this.furnitureRentalTabObj, this.healthClubTabObj, this.schoolSearchTabObj,
      this.settlingInServicesTabObj, this.transitionAssistancesTabObj, this.tuitionEducationTabObj);
    this.notify.next(true);    
    
    this.saveData(actionType);
  }

  saveData(actionType) {
 
    this.formObj.get('airportPickupList').patchValue(this.airportFormDataList);
    this.formObj.get('areaTourList').patchValue(this.autoTourFormDataList);
    this.formObj.get('autoRentalList').patchValue(this.autoRentalFormDataList);
    this.formObj.get('conciergeServicesList').patchValue(this.conciergeFormDataList);
    this.formObj.get('departureServicesList').patchValue(this.departureFormDataList);
    this.formObj.get('furnitureServicesList').patchValue(this.furnitureFormDataList);
    this.formObj.get('reimburseMembershipDuesList').patchValue(this.healthFormDataList);
    this.formObj.get('schoolSearchList').patchValue(this.schoolFormDataList);        
    this.formObj.get('settlingInServicesList').patchValue(this.settlingFormDataList);
    this.formObj.get('transAssistList').patchValue(this.transitionFormDataList);
    this.formObj.get('tuitionEducationList').patchValue(this.tuitionFormDataList);

    this.policyInfo = super.setPolicyStatus(this.policyInfo);
    
    // Validate All Tabs data (Mar 10)
    let isFormValid = this.isFormValid(this.formObj, this.airportTabObj, this.areaTourTabObj, this.autoRentalTabObj, this.conciergeServicesTabObj,
      this.departureServicesTabObj, this.furnitureRentalTabObj, this.healthClubTabObj, this.schoolSearchTabObj,
      this.settlingInServicesTabObj, this.transitionAssistancesTabObj, this.tuitionEducationTabObj);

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
      'destinationServices': isFormEmpty ? null : this.formObj.value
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
  getAirportFormData(formData) {    
    this.airportFormDataList.push(formData);
  }

  // Get data from child component using Emit event
  getAutoTourFormData(formData) {    
    this.autoTourFormDataList.push(formData);
  }

  // Get data from child component using Emit event
  getAutoRentalFormData(formData) {    
    this.autoRentalFormDataList.push(formData);
  }

  // Get data from child component using Emit event
  getConciergeFormData(formData) {    
    this.conciergeFormDataList.push(formData);
  }

  // Get data from child component using Emit event
  getDepartureFormData(formData) {    
    this.departureFormDataList.push(formData);
  }

  // Get data from child component using Emit event
  getFurnitureFormData(formData) {    
    this.furnitureFormDataList.push(formData);
  }

  // Get data from child component using Emit event
  getHealthFormData(formData) {    
    this.healthFormDataList.push(formData);
  }

  // Get data from child component using Emit event
  getSchoolFormData(formData) {    
    this.schoolFormDataList.push(formData);
  }

  // Get data from child component using Emit event
  getSettlingFormData(formData) {    
    this.settlingFormDataList.push(formData);
  }

  // Get data from child component using Emit event
  getTransitionFormData(formData) {    
    this.transitionFormDataList.push(formData);
  }

  // Get data from child component using Emit event
  getTuitionFormData(formData) {    
    this.tuitionFormDataList.push(formData);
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
      else if(actionType == this.actionType.Next) {
        this.policyService.setPolicyInfo(response);
        super.next();
      }
      this.setFormData();
    });
  }

  setFormData() {
    this.data$ = this.policyService.getPolicyInfo().subscribe(obj=> {      
      //Airport Tab
      this.airportTabObj.param = this.airportTabObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'airportPickupInd', 'airportPickupEmpTypeInd', 'airportPickupHomeTypeInd').param;
      this.airportTabs = this.airportTabObj.perform(this.airportTabObj.param);

      //Area Tour Tab
      this.areaTourTabObj.param = this.areaTourTabObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'areaTour', 'areaTourEmpTypeInd', 'areaTourHomeTypeInd').param;
      this.areaTourTabs = this.areaTourTabObj.perform(this.areaTourTabObj.param);

      //Auto Rental Tab
      this.autoRentalTabObj.param = this.autoRentalTabObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'autoRental', 'autoRentalEmpTypeInd', 'autoRentalHomeTypeInd').param;
      this.autoRentalTabs = this.autoRentalTabObj.perform(this.autoRentalTabObj.param);

      //Concierge Services Tab
      this.conciergeServicesTabObj.param = this.conciergeServicesTabObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'conciergeServices', 'conciergeServicesEmpTypeInd', 'conciergeServicesHomeTypeInd').param;
      this.conciergeServicesTabs = this.conciergeServicesTabObj.perform(this.conciergeServicesTabObj.param);

      //Departure Services Tab
      this.departureServicesTabObj.param = this.departureServicesTabObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'departureServices', 'departureServicesEmpTypeInd', 'departureServicesHomeTypeInd').param;
      this.departureServicesTabs = this.departureServicesTabObj.perform(this.departureServicesTabObj.param);

      //Furniture Rental Tab
      this.furnitureRentalTabObj.param = this.furnitureRentalTabObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'furnitureServices', 'furnitureServicesEmpTypeInd', 'furnitureServicesHomeTypeInd').param;
      this.furnitureRentalTabs = this.furnitureRentalTabObj.perform(this.furnitureRentalTabObj.param);

      //Health Club Tab
      this.healthClubTabObj.param = this.healthClubTabObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'healthClub', 'healthClubEmpTypeInd', 'healthClubHomeTypeInd').param;
      this.healthClubTabs = this.healthClubTabObj.perform(this.healthClubTabObj.param);

      //School Search Tab
      this.schoolSearchTabObj.param = this.schoolSearchTabObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'schoolSearch', 'schoolSearchEmpTypeInd', 'schoolSearchHomeTypeInd').param;
      this.schoolSearchTabs = this.schoolSearchTabObj.perform(this.schoolSearchTabObj.param);

      //Settling in service Tab
      this.settlingInServicesTabObj.param = this.settlingInServicesTabObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'settlingInServices', 'settlingInServicesEmpTypeInd', 'settlingInServicesHomeTypeInd').param;
      this.settlingInServicesTabs = this.settlingInServicesTabObj.perform(this.settlingInServicesTabObj.param);

      //Transition Tab
      this.transitionAssistancesTabObj.param = this.transitionAssistancesTabObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'transAssist', 'transAssistEmpTypeInd', 'transAssistHomeTypeInd').param;
      this.transitionAssistancesTabs = this.transitionAssistancesTabObj.perform(this.transitionAssistancesTabObj.param);

      //Tution Education Tab
      this.tuitionEducationTabObj.param = this.tuitionEducationTabObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'tuitionEducation', 'tuitionEducationEmpTypeInd', 'tuitionEducationHomeTypeInd').param;
      this.tuitionEducationTabs = this.tuitionEducationTabObj.perform(this.tuitionEducationTabObj.param);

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
    
    if(this.get$)
      this.get$.unsubscribe();

    if(this.saveData$)
      this.saveData$.unsubscribe();

    if(this.data$)
      this.data$.unsubscribe();
  }

}