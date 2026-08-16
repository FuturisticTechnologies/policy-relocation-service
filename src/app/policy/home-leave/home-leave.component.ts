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
import { HomeLeaveService } from './home-leave.service';

/*

* Description: This component is used for saving Home Leave.

* Author: Vinit

* Date: Feb 26, 2021

*/

@Component({
  selector: 'app-home-leave',
  templateUrl: './home-leave.component.html',
  styleUrls: ['./home-leave.component.css']
})
export class HomeLeaveComponent extends BaseComponent implements OnInit, OnDestroy {

  // Variables Declaration
  policyInfo: any;
  requestObj = {};
  chkEnum = CommonConstants.CHKBoxType;
  actionType = CommonConstants.ActionType;
  parentForm = 'homeLeave';
  hlId: number;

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
  hlDataSub$: Subscription;
  updateData$: Subscription;

  // Tab Data List
  transportationFormDataList = [];
  lodgingFormDataList = [];
  mealsFormDataList = [];

  transportationTypeList = TransportationTypeList;
  
  // Constructor
  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private ngxService: NgxUiLoaderService,
    public policyBenefitCategoryService: PolicyBenefitCategoryService,
    private homeLeaveService: HomeLeaveService,
    private activateRoute: ActivatedRoute ) { 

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
      this.hlId = parseInt(params['sbid']) | 0;
    });

    this.getPolicyInfo();

    if(this.hlId)
      this.getHomeLeaveInfo();
  }

  getHomeLeaveInfo() {
    this.hlDataSub$ = this.homeLeaveService.getHomeLeave(this.benefitId,this.hlId).subscribe(response => {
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
      lodgingInd: [],
      mealsInd: [],
      transportationEmpTypeInd: [''],
      transportationHomeTypeInd: [''],
      lodgingEmpTypeInd: [''],
      lodgingHomeTypeInd: [''],
      mealsEmpTypeInd: [''],
      mealsHomeTypeInd: [''],
      homeLeaveTransportationList: [],
      homeLeaveMealsList: [],
      homeLeaveLodgingList: [],
      benefitComment: [''],
      benefitCode: ['HOMELEAVE'],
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
      this.setFormValidator('homeLeaveTransportationList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('homeLeaveTransportationList', null);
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
      this.setFormValidator('homeLeaveLodgingList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('homeLeaveLodgingList', null);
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
      this.setFormValidator('homeLeaveMealsList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('homeLeaveMealsList', null);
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
    
    this.formObj.get('homeLeaveTransportationList').patchValue(this.transportationFormDataList);
    this.formObj.get('homeLeaveLodgingList').patchValue(this.lodgingFormDataList);
    this.formObj.get('homeLeaveMealsList').patchValue(this.mealsFormDataList);

    // this.policyInfo = super.setPolicyStatus(this.policyInfo);
    
    // Validate All Tabs data (Mar 10)
    let isFormValid = this.isFormValid(this.formObj, this.ltTransportationObj, this.ltLodgingObj, this.ltMealsObj);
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
     
    const requestObj = this.formObj.value;

    // This method will be called on Submit button to check whether benefits are filled up or not.
    if(actionType === this.actionType.Submit && !this.isFormReadyToSubmit(requestObj)) {
      this.commonService.errorAlert(CommonConstants.Message.NotReady);
      return false;
    }
    
    let currentEmp = JSON.parse(sessionStorage.getItem('user'));
    this.ngxService.start();
    if(this.hlId) {
      requestObj.updatedBy = currentEmp.empId;
      let feeCodeList = requestObj.homeLeaveTransportationList;
      feeCodeList.forEach(element => { 
        if(element.homeLeaveTransportTypeList) {
          let feeArr = [];
          element.homeLeaveTransportTypeList.map(value => { 
            if(typeof value === 'string') { feeArr.push({"transportationTypeCode" : value}); }
            else { feeArr.push({"transportationTypeCode" : value.transportationTypeCode}); }  
          });
          element.homeLeaveTransportTypeList = feeArr;
        }    
      });
      this.updateData$ = this.homeLeaveService.updateHomeLeave(this.benefitId, this.hlId, requestObj).subscribe(response => {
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
      let feeCodeList = requestObj.homeLeaveTransportationList;
      feeCodeList.forEach(element => { 
        if(element.homeLeaveTransportTypeList) {
          let feeArr = [];
          element.homeLeaveTransportTypeList.map(value => { 
            if(typeof value === 'string') { feeArr.push({"transportationTypeCode" : value}); }
            else { feeArr.push({"transportationTypeCode" : value.transportationTypeCode}); }  
          });
          element.homeLeaveTransportTypeList = feeArr;
        }    
      });
      this.saveData$ = this.homeLeaveService.saveHomeLeave(this.benefitId,requestObj).subscribe(response => {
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

      //Meals Tab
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
    
    if (this.get$)
      this.get$.unsubscribe();

    if (this.saveData$)
      this.saveData$.unsubscribe();

    if(this.data$)
      this.data$.unsubscribe();

    if(this.routeSub$)
      this.routeSub$.unsubscribe();

    if(this.hlDataSub$)
      this.hlDataSub$.unsubscribe();

    if(this.updateData$)
      this.updateData$.unsubscribe();
  }

}
