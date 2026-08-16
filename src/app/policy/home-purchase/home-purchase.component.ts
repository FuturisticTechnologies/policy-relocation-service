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

* Description: This component is used for saving Home Purchase.

* Author: Vinit

* Date: Feb 12, 2021

*/

// Data Import
import { CurrencyTypeList } from '@app/policy/data';

@Component({
  selector: 'app-home-purchase',
  templateUrl: './home-purchase.component.html',
  styleUrls: ['./home-purchase.component.css']
})

export class HomePurchaseComponent extends BaseComponent implements OnInit, OnDestroy {

  // Variables Declaration
  policyInfo: any;
  requestObj = {};
  chkEnum = CommonConstants.CHKBoxType;
  actionType = CommonConstants.ActionType;
  parentForm = 'homePurchase';

  employeeType: string = 'BOTHDIFF';   // CURREMPL|NEWHIRE|BOTHEQUL|BOTHDIFF
  homeOwnerType: string = 'BOTHDIFF';  // HOMEOWNR|RENTER|BOTHEQUL|BOTHDIFF

  // Tabs List
  bonusTabs = [];
  pointsTabs = [];
  costsTabs = [];
  inspectionsTabs = [];
  differentialTabs = [];
  subsidyTabs = [];

  // Classes
  ltBonusObj: TabFactory;
  ltPointsObj: TabFactory;
  ltClosingCostsObj: TabFactory;
  ltInspectionsObj: TabFactory;
  ltDifferentialsObj: TabFactory;
  ltSubsidyObj: TabFactory;

  // Pass data to child components
  notify: Subject<boolean> = new Subject();

  // Subscription
  policyDataSub$: Subscription;
  saveData$: Subscription;
  get$: Subscription;
  data$: Subscription;

  // Tab Data List
  bonusFormDataList = [];
  pointsFormDataList = [];
  costsFormDataList = [];
  inspectionsFormDataList = [];
  differentialFormDataList = [];
  subsidyFormDataList = [];

  currencyTypeList = CurrencyTypeList;

  // Constructor
  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private ngxService: NgxUiLoaderService) {

    super(router, fb, policyService, navigationService);

    this.ltBonusObj = new TabFactory();
    this.ltPointsObj = new TabFactory();
    this.ltClosingCostsObj = new TabFactory();
    this.ltInspectionsObj = new TabFactory();
    this.ltDifferentialsObj = new TabFactory();
    this.ltSubsidyObj = new TabFactory();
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
      homePurchaseBonus: [],
      homePurchasePoints: [],
      homePurchaseClosingCost: [],
      homePurchaseInspection: [],
      homePurchaseMortgageDiff: [],
      homePurchaseMortgageSubsidy: [],
      homePurchaseBonusEmpTypeInd: [],
      homePurchaseBonusHomeTypeInd: [],
      homePurchasePointsEmpTypeInd: [],
      homePurchasePointsHomeTypeInd: [],
      homePurchaseClosingCostEmpTypeInd: [],
      homePurchaseClosingCostHomeTypeInd: [],
      homePurchaseInspectionEmpTypeInd: [],
      homePurchaseInspectionHomeTypeInd: [],
      mortgageDiffEmpTypeInd: [],
      mortgageDiffHomeTypeInd: [],
      mortgageSubsidyEmpTypeInd: [],
      mortgageSubsidyHomeTypeInd: [],
      homePurchaseBonusList: [],
      homePurchasePointsList: [],
      homePurchaseClosingCostList: [],
      homePurchaseInspectionList: [],
      mortgageDiffList: [],
      mortgageSubsidyList: [],
      homePurchaseComment: ['']
    });
  }

  // Home Purchase Bonus Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  bonusCheckBoxes_onChange(e, btnId) {
    this.bonusTabs = this.checkBoxes_onChange(e, btnId, this.ltBonusObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('homePurchaseBonusList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('homePurchaseBonusList', null);
    }
  }

  // Home Purchase Points Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  pointsCheckBoxes_onChange(e, btnId) {
    this.pointsTabs = this.checkBoxes_onChange(e, btnId, this.ltPointsObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('homePurchasePointsList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('homePurchasePointsList', null);
    }
  }

  // Home Purchase Closing Costs Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  costsCheckBoxes_onChange(e, btnId) {
    this.costsTabs = this.checkBoxes_onChange(e, btnId, this.ltClosingCostsObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('homePurchaseClosingCostList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('homePurchaseClosingCostList', null);
    }
  }

  // Home Purchase Inspections Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  inspectCheckBoxes_onChange(e, btnId) {
    this.inspectionsTabs = this.checkBoxes_onChange(e, btnId, this.ltInspectionsObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('homePurchaseInspectionList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('homePurchaseInspectionList', null);
    }
  }

  // Home Purchase Inspections Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  diffCheckBoxes_onChange(e, btnId) {
    this.differentialTabs = this.checkBoxes_onChange(e, btnId, this.ltDifferentialsObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('mortgageDiffList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('mortgageDiffList', null);
    }
  }

  // Home Purchase Inspections Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  subsidyCheckBoxes_onChange(e, btnId) {
    this.subsidyTabs = this.checkBoxes_onChange(e, btnId, this.ltSubsidyObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('mortgageSubsidyList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
      this.setFormValidator('mortgageSubsidyList', null);
    }
  }


  save(actionType) {
    this.bonusFormDataList = [];
    this.pointsFormDataList = [];
    this.costsFormDataList = [];
    this.inspectionsFormDataList = [];
    this.differentialFormDataList = [];
    this.subsidyFormDataList = [];

    this.resetValidation(this.ltBonusObj, this.ltPointsObj, this.ltClosingCostsObj, this.ltInspectionsObj, this.ltDifferentialsObj, this.ltSubsidyObj);

    this.notify.next(true);
    this.saveData(actionType);
  }

  saveData(actionType) {

    this.formObj.get('homePurchaseBonusList').patchValue(this.bonusFormDataList);
    this.formObj.get('homePurchasePointsList').patchValue(this.pointsFormDataList);
    this.formObj.get('homePurchaseClosingCostList').patchValue(this.costsFormDataList);
    this.formObj.get('homePurchaseInspectionList').patchValue(this.inspectionsFormDataList);
    this.formObj.get('mortgageDiffList').patchValue(this.differentialFormDataList);
    this.formObj.get('mortgageSubsidyList').patchValue(this.subsidyFormDataList);

    this.policyInfo = super.setPolicyStatus(this.policyInfo);

    // Validate All Tabs data (Mar 10)
    let isFormValid = this.isFormValid(this.formObj, this.ltBonusObj, this.ltPointsObj, this.ltClosingCostsObj, this.ltInspectionsObj, this.ltDifferentialsObj, this.ltSubsidyObj);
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

    const requestObj = {
      ...this.policyInfo,
      'homePurchase': isFormEmpty ? null : this.formObj.value
    }

    // This method will be called on Submit button to check whether benefits are filled up or not.
    if (actionType === this.actionType.Submit && !this.isFormReadyToSubmit(requestObj)) {
      this.commonService.errorAlert(CommonConstants.Message.NotReady);
      return false;
    }

    this.ngxService.start();
    this.saveData$ = this.policyService.savePolicy(requestObj).subscribe(response => {
      if (actionType === this.actionType.Save || actionType === this.actionType.Next) {
        this.getPolicyData(actionType);
      } else if (actionType === this.actionType.Submit) {
        this.ngxService.stop();
        this.commonService.successAlert(CommonConstants.Message.DataSaved);
        this.router.navigate(['/viewPolicy']);
      }
    });
  }

  getBonusFormData(formData) {
    this.bonusFormDataList.push(formData);
  }

  getPointsFormData(formData) {
    this.pointsFormDataList.push(formData);
  }

  getCostsFormData(formData) {
    this.costsFormDataList.push(formData);
  }

  getInspectionsFormData(formData) {
    this.inspectionsFormDataList.push(formData);
  }

  getDifferentialFormData(formData) {
    this.differentialFormDataList.push(formData);
  }

  getSubsidyFormData(formData) {
    this.subsidyFormDataList.push(formData);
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
    this.data$ = this.policyService.getPolicyInfo().subscribe(obj => {
      //Bonus Tab
      this.ltBonusObj.param = this.ltBonusObj
        .setBenefitCheckboxes(obj[this.parentForm], 'homePurchaseBonus', 'homePurchaseBonusEmpTypeInd', 'homePurchaseBonusHomeTypeInd').param;

      this.bonusTabs = this.ltBonusObj.perform(this.ltBonusObj.param);

      //Points Tab
      this.ltPointsObj.param = this.ltPointsObj
        .setBenefitCheckboxes(obj[this.parentForm], 'homePurchasePoints', 'homePurchasePointsEmpTypeInd', 'homePurchasePointsHomeTypeInd').param;

      this.pointsTabs = this.ltPointsObj.perform(this.ltPointsObj.param);

      //Clsoing Cost Tab
      this.ltClosingCostsObj.param = this.ltClosingCostsObj
        .setBenefitCheckboxes(obj[this.parentForm], 'homePurchaseClosingCost', 'homePurchaseClosingCostEmpTypeInd', 'homePurchaseClosingCostHomeTypeInd').param;

      this.costsTabs = this.ltClosingCostsObj.perform(this.ltClosingCostsObj.param);

      //Inspection Tab
      this.ltInspectionsObj.param = this.ltInspectionsObj
        .setBenefitCheckboxes(obj[this.parentForm], 'homePurchaseInspection', 'homePurchaseInspectionEmpTypeInd', 'homePurchaseInspectionHomeTypeInd').param;

      this.inspectionsTabs = this.ltInspectionsObj.perform(this.ltInspectionsObj.param);

      //Differential Tab
      this.ltDifferentialsObj.param = this.ltDifferentialsObj
        .setBenefitCheckboxes(obj[this.parentForm], 'homePurchaseMortgageDiff', 'mortgageDiffEmpTypeInd', 'mortgageDiffHomeTypeInd').param;

      this.differentialTabs = this.ltDifferentialsObj.perform(this.ltDifferentialsObj.param);

      //Differential Tab
      this.ltDifferentialsObj.param = this.ltDifferentialsObj
        .setBenefitCheckboxes(obj[this.parentForm], 'homePurchaseMortgageDiff', 'mortgageDiffEmpTypeInd', 'mortgageDiffHomeTypeInd').param;

      this.differentialTabs = this.ltDifferentialsObj.perform(this.ltDifferentialsObj.param);

      //Subsidy Tab
      this.ltSubsidyObj.param = this.ltSubsidyObj
        .setBenefitCheckboxes(obj[this.parentForm], 'homePurchaseMortgageSubsidy', 'mortgageSubsidyEmpTypeInd', 'mortgageSubsidyHomeTypeInd').param;

      this.subsidyTabs = this.ltSubsidyObj.perform(this.ltSubsidyObj.param);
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

    if (this.data$)
      this.data$.unsubscribe();
  }

}
