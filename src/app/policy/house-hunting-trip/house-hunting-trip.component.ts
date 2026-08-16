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

// Data Import
import { TransportationTypeList, FrequencyTypeList } from '@app/policy/data';
import { PolicyBenefitCategoryService } from '../policy-benefit-category/policy-benefit-category.service';
import { HouseHuntingTripService } from '@app/policy/house-hunting-trip/house-hunting-trip.service';

/*

* Description: This component is used for saving House Hunting Trip.

* Author: Vinit

* Date: March 4, 2021

*/

@Component({
  selector: 'app-house-hunting-trip',
  templateUrl: './house-hunting-trip.component.html',
  styleUrls: ['./house-hunting-trip.component.css']
})
export class HouseHuntingTripComponent extends BaseComponent implements OnInit, OnDestroy {

  // Variables Declaration
  policyInfo: any;
  requestObj = {};
  chkEnum = CommonConstants.CHKBoxType;
  actionType = CommonConstants.ActionType;
  parentForm = 'houseHuntingTrip';
  hhId: number;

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
  dupDataSub$: Subscription;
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
    private houseHuntingTripService: HouseHuntingTripService,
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
      this.hhId = parseInt(params['sbid']) | 0;
    });

    this.getPolicyInfo();

    if(this.hhId)
      this.getHouseHuntingInfo();
  }

  getHouseHuntingInfo() {
    this.dupDataSub$ = this.houseHuntingTripService.getHouseHunting(this.benefitId,this.hhId).subscribe(response => {
      if(response.data) {
        console.log(response.data);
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
      houseHuntingTripBenefitId: [],
      transportationInd: [],
      tripTransportationEmpTypeInd: [],
      tripTransportationHomeTypeInd: [],
      houseHuntingTripTransportationList: [''],

      mealsInd: [''],
      tripMealsEmpTypeInd: [''],
      tripMealsHomeTypeInd: [''],
      houseHuntingTripMealsList: [''],

      lodgingInd: [''],
      tripLodgingEmpTypeInd: [],
      tripLodgingHomeTypeInd: [],
      houseHuntingTripLodgingList: [],

      benefitComment: [''],
      benefitCode: ['HOUSEHUNTING'],
      benefitTypeCode: ['PDT']
    });
    
  }

  // Home Leave Transportation Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  trpCheckBoxes_onChange(e, btnId) {
    this.transportationTabs = this.checkBoxes_onChange(e, btnId, this.ltTransportationObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('houseHuntingTripTransportationList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('houseHuntingTripTransportationList', null);
    }
  }

  // Home Leave Lodging Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  lodgingCheckBoxes_onChange(e, btnId) {    
    this.lodgingTabs = this.checkBoxes_onChange(e, btnId, this.ltLodgingObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('houseHuntingTripLodgingList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('houseHuntingTripLodgingList', null);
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
      this.setFormValidator('houseHuntingTripMealsList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('houseHuntingTripMealsList', null);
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
    
    this.formObj.get('houseHuntingTripTransportationList').patchValue(this.transportationFormDataList);
    this.formObj.get('houseHuntingTripLodgingList').patchValue(this.lodgingFormDataList);
    this.formObj.get('houseHuntingTripMealsList').patchValue(this.mealsFormDataList);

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
    if(this.hhId) {
      requestObj.updatedBy = currentEmp.empId;
      let feeCodeList = requestObj.houseHuntingTripTransportationList;
      feeCodeList.forEach(element => { 
        if(element.houseHuntingTripTransportTypeList) {
          let feeArr = [];
          element.houseHuntingTripTransportTypeList.map(value => { 
            if(typeof value === 'string') { feeArr.push({"transportationTypeCode" : value}); }
            else { feeArr.push({"transportationTypeCode" : value.transportationTypeCode}); }
          });
          element.houseHuntingTripTransportTypeList = feeArr;
        }
      });
      this.updateData$ = this.houseHuntingTripService.updateHouseHunting(this.benefitId, this.hhId, requestObj).subscribe(response => {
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
      let feeCodeList = requestObj.houseHuntingTripTransportationList;
      feeCodeList.forEach(element => { 
        if(element.houseHuntingTripTransportTypeList) {
          let feeArr = [];
          element.houseHuntingTripTransportTypeList.map(value => { 
            if(typeof value === 'string') { feeArr.push({"transportationTypeCode" : value}); }
            else { feeArr.push({"transportationTypeCode" : value.transportationTypeCode}); }
          });
          element.houseHuntingTripTransportTypeList = feeArr;
        }
      });
      this.saveData$ = this.houseHuntingTripService.saveHouseHunting(this.benefitId,requestObj).subscribe(response => {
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
        this.commonService.successAlert(CommonConstants.Message.SavedSuccess);
      }
      else if (actionType == this.actionType.Next) {
        super.next();
      }
    });
  }

  setFormData(obj) {
      //Transportation Tab
      this.ltTransportationObj.param = this.ltTransportationObj
                                .setBenefitCheckboxes(obj, 'transportationInd', 'tripTransportationEmpTypeInd', 'tripTransportationHomeTypeInd').param;

      this.transportationTabs = this.ltTransportationObj.perform(this.ltTransportationObj.param);

      //Lodging Tab
      this.ltLodgingObj.param = this.ltLodgingObj
                                .setBenefitCheckboxes(obj, 'lodgingInd', 'tripLodgingEmpTypeInd', 'tripLodgingHomeTypeInd').param;

      this.lodgingTabs = this.ltLodgingObj.perform(this.ltLodgingObj.param);

      //Meals Tab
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
    
    if (this.get$)
      this.get$.unsubscribe();

    if (this.saveData$)
      this.saveData$.unsubscribe();

    if(this.data$)
      this.data$.unsubscribe();

    if(this.updateData$)
      this.updateData$.unsubscribe();

    if(this.routeSub$)
      this.routeSub$.unsubscribe();
    
    if(this.dupDataSub$)
      this.dupDataSub$.unsubscribe();
  }

}
