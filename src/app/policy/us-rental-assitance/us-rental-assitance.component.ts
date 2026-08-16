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
import { UsRentalService } from './us-rental.service';
import { PolicyBenefitCategoryService } from '../policy-benefit-category/policy-benefit-category.service';

/*

* Description: This component is used for saving US Rental Assistance

* Author: Vinit

* Date: March 10, 2021

*/

@Component({
  selector: 'app-us-rental-assitance',
  templateUrl: './us-rental-assitance.component.html',
  styleUrls: ['./us-rental-assitance.component.css']
})
export class UsRentalAssitanceComponent extends BaseComponent implements OnInit, OnDestroy {

  // Variables Declaration
  policyInfo: any;
  requestObj = {};
  chkEnum = CommonConstants.CHKBoxType;
  actionType = CommonConstants.ActionType;
  parentForm = 'usRentalAssistance';

  employeeType: string;   // CURREMP|NEWHIRE|BOTHEQUL|BOTHDIFF
  homeOwnerType: string;  // HOMEOWNR|RENTER|BOTHEQUL|BOTHDIFF
  usRentalId: number;
  // Tabs List
  rentalTabs = [];
  finderTabs = [];

  // Classes
  ltRentalObj: TabFactory;
  ltFinderObj: TabFactory;

  // Pass data to child components
  notify: Subject<boolean> = new Subject();

  // Subscription
  policyDataSub$: Subscription;
  saveData$: Subscription;
  get$: Subscription;
  data$: Subscription;
  routeSub$: Subscription;
  usRentalDataSub$: Subscription;
  // Tab Data List
  rentalFormDataList = [];
  finderFormDataList = [];

  // Constructor
  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private ngxService: NgxUiLoaderService,
    private activateRoute: ActivatedRoute,
    private usRentalService: UsRentalService,
    public policyBenefitCategoryService: PolicyBenefitCategoryService,) {

    super(router, fb, policyService, navigationService);

    this.ltRentalObj = new TabFactory();
    this.ltFinderObj = new TabFactory();
  }

  ngOnInit(): void {
    this.createMainForm();
    /// this.getPolicyInfo();
    this.getRouteParams()
  }

  getRouteParams() {
    this.routeSub$ = this.activateRoute.queryParams.subscribe(params => {
      this.companyId = parseInt(params['id']) | 0;
      this.benefitId = parseInt(params['bid']) | 0;
      this.usRentalId = parseInt(params['sbid']) | 0;
    });

    this.getPolicyInfo();

    if (this.usRentalId) {
      this.getUsRentalInfo();
    }
  }

  getUsRentalInfo() {
    this.usRentalDataSub$ = this.usRentalService.getUsRental(this.benefitId, this.usRentalId).subscribe(response => {
      if (response.data) {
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
      this.ngxService.stop();
    });
  }

  createMainForm() {
    this.formObj = this.fb.group({
      rentalTourInd: [],
      usRentTourEmpTypeInd: [],
      usRentTourHomeTypeInd: [],
      usRentalAssistanceTourList: [],
      findersFeeInd: [],
      usRentFeeEmpTypeInd: [],
      usRentFeeHomeTypeInd: [],
      usRentalAssistanceFeeList: [],
      benefitCode: ['USRENTASSIST'],
      benefitTypeCode: ['PDT']
    });
  }


  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  rentalCheckBoxes_onChange(e, btnId) {
    this.rentalTabs = this.checkBoxes_onChange(e, btnId, this.ltRentalObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('usRentalAssistanceTourList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('usRentalAssistanceTourList', null);
    }
  }


  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  finderCheckBoxes_onChange(e, btnId) {
    this.finderTabs = this.checkBoxes_onChange(e, btnId, this.ltFinderObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('usRentalAssistanceFeeList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('usRentalAssistanceFeeList', null);
    }
  }

  save(actionType) {

    this.rentalFormDataList = [];
    this.finderFormDataList = [];

    this.resetValidation(this.ltRentalObj, this.ltFinderObj);  // Reset All Validation 
    this.notify.next(true);

    this.saveData(actionType);
  }

  saveData(actionType) {

    this.formObj.get('usRentalAssistanceTourList').patchValue(this.rentalFormDataList);
    this.formObj.get('usRentalAssistanceFeeList').patchValue(this.finderFormDataList);



    // Validate All Tabs data (Mar 10)
    let isFormValid = this.isFormValid(this.formObj, this.ltRentalObj, this.ltFinderObj);
    if (!isFormValid) {
      this.commonService.errorAlert(CommonConstants.Message.RequiredMissing);
      return false;
    }

    // Check whether entire form is empty or not. If empty then set null in request object so that empty icon can be set in Menu option.
    let isFormEmpty = this.isFormEmpty(this.formObj);

    if (isFormEmpty && (actionType === this.actionType.Next || actionType === this.actionType.Submit)) {
      this.commonService.errorAlert(CommonConstants.Message.EmptyData);
      return false;
    }

    const requestObj = this.formObj.value;


    // This method will be called on Submit button to check whether benefits are filled up or not.
    if (actionType === this.actionType.Submit && !this.isFormReadyToSubmit(requestObj)) {
      this.commonService.errorAlert(CommonConstants.Message.NotReady);
      return false;
    }
    let currentEmp = JSON.parse(sessionStorage.getItem('user'));
    this.ngxService.start();
    if (this.usRentalId) {
      requestObj.updatedBy = currentEmp.empId;
      this.saveData$ = this.usRentalService.updateUsRental(this.benefitId, this.usRentalId, requestObj).subscribe(response => {
        if (actionType === this.actionType.Save || actionType === this.actionType.Next) {
          this.getPolicyData(actionType);
        } else if (actionType === this.actionType.Submit) {
          this.ngxService.stop();
          this.commonService.successAlert(CommonConstants.Message.DataSaved);
          this.router.navigate(['/viewPolicy']);
        }
      });

    } else {
      requestObj.createdBy = currentEmp.empId;
      this.saveData$ = this.usRentalService.saveUsRental(this.benefitId, requestObj).subscribe(response => {
        if (actionType === this.actionType.Save || actionType === this.actionType.Next) {
          this.getPolicyData(actionType);
        } else if (actionType === this.actionType.Submit) {
          this.ngxService.stop();
          this.commonService.successAlert(CommonConstants.Message.DataSaved);
          this.router.navigate(['/viewPolicy']);
        }
      });
    }
  }

  // Get data from child component using Emit event
  getRentalFormData(formData) {
    this.rentalFormDataList.push(formData);
  }

  // Get data from child component using Emit event
  getFinderFormData(formData) {
    this.finderFormDataList.push(formData);
  }

  // Get Data from Service Endpoint
  getPolicyData(actionType) {
    this.get$ = this.policyService.getPolicy(this.companyId, this.benefitId).subscribe(response => {
      this.ngxService.stop();
      if (actionType == this.actionType.Save) {
        //this.policyService.setPolicyInfo(response);
        // this.getPolicyInfo();
        this.commonService.successAlert(CommonConstants.Message.SavedSuccess);
      }
      else if (actionType == this.actionType.Next) {
        //   this.policyService.setPolicyInfo(response);
        super.next();
      }

      //  this.setFormData();
    });
  }

  back() {
    //this.router.navigateByUrl(`/policy/edit/policybenefits?id=${this.companyId}`);
    super.back();
  }

  setFormData(resData) {
    //  this.data$ = this.policyService.getPolicyInfo().subscribe(obj=> {      
    //Employee Tab
    this.ltRentalObj.param = this.ltRentalObj
      .setBenefitCheckboxes(resData, 'rentalTourInd', 'usRentTourEmpTypeInd', 'usRentTourHomeTypeInd').param;

    this.rentalTabs = this.ltRentalObj.perform(this.ltRentalObj.param);

    //Family Tab
    this.ltFinderObj.param = this.ltFinderObj
      .setBenefitCheckboxes(resData, 'findersFeeInd', 'usRentFeeEmpTypeInd', 'usRentFeeHomeTypeInd').param;

    this.finderTabs = this.ltFinderObj.perform(this.ltFinderObj.param);
    // });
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

    if (this.data$)
      this.data$.unsubscribe();

      if (this.routeSub$)
      this.routeSub$.unsubscribe();

      if (this.usRentalDataSub$)
      this.usRentalDataSub$.unsubscribe();

  }

}
