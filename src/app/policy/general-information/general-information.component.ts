import { CommonService } from '@app/core/commonServices/common.service';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs/Subscription';
import { BaseComponent } from '@app/policy/base/base.component';
import { CommonConstants } from '@app/core/commonConstants/constants';
import { PolicyBenefitCategoryService } from '@app/policy/policy-benefit-category/policy-benefit-category.service';

// Data Import
import {
  PolicyStatusList, TracingSetList, EmployeeTypeList, HomeOwnerTypeList,
  RepaymentAgreementList, CostEstimateList, FarGuidelinesList, BenefitPackageTypeList,
  CappedPolicyList, LumpsumInternPolicyList, PolicyTypeList, GrossUpList,
  TaxAssistancePolicyList, YesNoList, AssignmentTypeList, CurrencyTypeList, WelcomeKit
} from '@app/policy/data';

// Service Import
import { PolicyService, NavigationService } from '@app/policy/services';
import Swal from "sweetalert2";
import { NgxUiLoaderService } from 'ngx-ui-loader';

/*

* Description: This component is used for saving General Information.

* Author: Adesh

* Date: Feb 08, 2021

*/

@Component({
  selector: 'app-general-information',
  templateUrl: './general-information.component.html',
  styleUrls: ['./general-information.component.css']
})
export class GeneralInformationComponent extends BaseComponent implements OnInit, OnDestroy {

  // Variables Declaration
  policyData = {};
  companyId;
  assignmentTypes: string[];
  // isNext = false;
  policyBenefitsConfigData = {};
  pointBasedChangeFlag = false;

  // Subscription
  policyDataSub$: Subscription;
  policies$: Subscription;
  routeSub$: Subscription;
  config$: Subscription;
  save$: Subscription;

  // Dropdown List
  policyStatusList = PolicyStatusList;
  tracingSetList = TracingSetList;
  employeeTypeList = EmployeeTypeList
  homeOwnerTypeList = HomeOwnerTypeList;
  repaymentAgreementList = RepaymentAgreementList;
  costEstimateList = CostEstimateList;
  farGuidelineList = FarGuidelinesList;
  benefitPackageTypeList = BenefitPackageTypeList;
  benefitPackageTypeListTemp = BenefitPackageTypeList;
  cappedPolicyList = CappedPolicyList;
  lumpsumInternPolicyList = LumpsumInternPolicyList;
  policyTypeList = PolicyTypeList;
  grossUpList = GrossUpList;
  yesNoList = YesNoList;
  taxAssistancePolicyList = TaxAssistancePolicyList;
  assignmentTypeList = AssignmentTypeList;
  currencyList = CurrencyTypeList;
  welcomeKit = WelcomeKit;

  formLabel = CommonConstants.FormLabel;

  // Constructor
  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public navigationService: NavigationService,
    private activateRoute: ActivatedRoute,
    private commonService: CommonService,
    private policyBenefitCategoryService: PolicyBenefitCategoryService,
    private ngxService: NgxUiLoaderService) {

    super(router, fb, policyService, navigationService);
  }

  ngOnInit(): void {
    this.commonService.removeItem(CommonConstants.StorageKey.DeleteAllBenefits);
    this.createMainForm();
    this.getRouteParams();
    this.prepareAssignmentTypeArray();
    this.getPolicyBenefitsConfigInfo();
  }

  // This method is used for getting the querystring id from url and call getPolicyData method
  getRouteParams() {
    this.routeSub$ = this.activateRoute.queryParams.subscribe(params => {
      this.companyId = parseInt(params['id']) | 0;
      this.benefitId = parseInt(params['bid']) | 0;

      if (this.companyId > 0) {
        this.getPoliyData();
      }
    });
  }

  // This method fetch policy data from stored data in service subscription
  getPoliyData() {
    this.policies$ = this.policyService.getPolicyInfo().subscribe(response => {

      if (response) {
        this.policyData = response;
        let currentEmp = JSON.parse(sessionStorage.getItem('user'));
        this.formObj.patchValue(this.policyData);
        // if(localStorage.getItem('IsNewPolicy')) {
        //   this.policyData['generalInfo'].createdBy = currentEmp.empId;
        // } else {
        //   this.policyData['generalInfo'].updatedBy = currentEmp.empId;
        // }

        if (localStorage.getItem('IsNewPolicy')) {
          this.policyData['createdBy'] = currentEmp.empId;
        } else {
          this.policyData['updatedBy'] = currentEmp.empId;
        }

        if (this.policyData['generalInfo'])
          this.formObj.patchValue(this.policyData['generalInfo']);

        /***************Temp addede by sonu : start***********/
        let tempArr = [];
        this.commonService.setItemInMemory('pointBasedFlexInd', this.policyData['pointBasedFlexInd']);
        this.benefitPackageTypeList = this.benefitPackageTypeListTemp;
        if (this.formObj.get('coreFlexInd').value == 'Y') {

          if(this.formObj.get('pointBasedFlexInd').value == 'Y')
          {
            this.commonService.setItemInMemory(CommonConstants.StorageKey.IsCoreFlex, true);
          }
         
          tempArr = this.benefitPackageTypeList.filter(function (data, index) {
            return data.value == "COREFLEX"
          })
          this.formObj.get('benefitPackageTypeCode').patchValue('COREFLEX');
          this.navigationService.setNavigationInfo(null);
        } else {
          this.commonService.removeItem(CommonConstants.StorageKey.IsCoreFlex);
          tempArr = this.benefitPackageTypeList.filter(function (data, index) {
            return data.value != "COREFLEX"
          });
          this.setFormValidator('pointBasedFlexInd', null);
        }
        this.benefitPackageTypeList = tempArr;
        /***************Temp addede by sonu : end***********/

        // if(this.policyData['generalInfo'].lsInternType === 'Y') {
        //   this.setFormValidator('lumpSumInternPolicy', Validators.required);
        // } else {
        //   this.setFormValidator('lumpSumInternPolicy', null);
        // }

        if (this.formObj.controls.grossUpInd.value) {
          this.onGrossupChange();
        }

        if (this.formObj.controls.paidByCode.value) {
          this.onRemburseChange();
        }

      }
    });
  }

  prepareAssignmentTypeArray() {
    let assignTypes: String = this.formObj.controls.assignmentTypes.value;
    if (assignTypes != null) {
      this.formObj.controls.assignmentTypeArray.setValue(assignTypes.split(","));
    }
  }

  // This method is used to create Reactive Form.
  createMainForm() {
    this.formObj = this.fb.group({
      corporationPolicyId: [this.companyId],
      clientName: [''],
      clientId: [],
      policyName: [],
      policyStatus: [null],
      policyTypeCode: [null, Validators.required],
      taxTreatment: [''],
      grossupPolicyCode: [null],
      taxAssistancePolicyCode: [''],
      startDate: [''],
      endDate: [''],
      funding: [''],
      tracingSet: [null],
      employeeTypeCode: [null, Validators.required],
      homeownerTypeCode: [null, Validators.required],
      costEstimateRequiredInd: [],
      rtrInd: [null],
      repaymentAgreementInd: [null],
      noReloPlannerInd: [''],
      farGuidelineApplyInd: [],
      lsInternInd: [''],
      poiInd: [''],
      expenseOnlyPolicyInd: [''],
      springboardEnabledPolicyInd: [''],
      assignmentTypes: [null],
      benefitPackageTypeCode: [null, Validators.required],
      cappedPolicyCode: [null, Validators.required],
      lumpSumInternPolicy: [null],
      policyStatusCode: ['DRAFT'],
      expnMgmtInd: [null, Validators.required],
      expnRcptReqInd: [null],
      expnRcptReqTotalAmt: [],
      expnRcptReqIndvlAmt: [],
      expnCurrencyCode: [],
      bankFeeInd: [null],
      bankFeeMaxAmt: [],
      bankFeeCurrencyCode: [],
      bankFeeGrossedUpInd: [],
      bankFeePaidByCode: [],
      bankFeeComment: [],
      exchgLossInd: [null],
      exchgLossMaxAmt: [],
      exchgLossCurrencyCode: [],
      exchgLossGrossedUpInd: [],
      exchgLossPaidByCode: [],
      exchgLossComment: [],
      grossUpInd: [],
      paidByCode: [],
      assignmentTypeArray: [],
      coreFlexInd: [null],
      pointBasedFlexInd: [null, Validators.required],
    });
  }

  getPolicyBenefitsConfigInfo() {

    this.policyBenefitsConfigData = {
      "version": 11,
      "compensationBenefitInd": false,
      "duplicateHousingBenefitInd": false,
      "finalMoveBenefitInd": false,
      "homeLeaveBenefitInd": false,
      "homePurchaseBenefitInd": false,
      "homeSaleBenefitInd": false,
      "preAcceptanceBenefitInd": false,
      "destinationServiceBenefitInd": false,
      "houseHuntingBenefitInd": false,
      "immigrationBenefitInd": false,
      "languageTrainingBenefitInd": false,
      "culturalTrainingBenefitInd": false,
      "oneTimePaymentBenefitInd": false,
      "onGoingBenefitInd": false,
      "propertyManagementBenefitInd": false,
      "assignmentHousingBenefitInd": false,
      "temporaryLivingBenefitInd": false,
      "houseHoldGoodsBenefitInd": false,
      "usRentalAssistanceBenefitInd": false,
      "airPortPickupInd": false,
      "applianceAllowInd": false,
      "areaTourInd": false,
      "autoLossSaleInd": false,
      "autoRegisterCostInd": false,
      "autoRentalInd": false,
      "autoShipInd": false,
      "conciergeSrvInd": false,
      "departureSrvInd": false,
      "discardDonateInd": false,
      "equityAdvanceInd": false,
      "equityLoanInd": false,
      "familyTransAssistInd": false,
      "furnitureRentalInd": false,
      "homeSaleBonusInd": false,
      "hsBvoInd": false,
      "hsRirectReimInd": false,
      "hsGboInd": false,
      "hsMarketingInd": false,
      "leaseBreakInd": false,
      "lossOnSaleInd": false,
      "lumpsumInd": false,
      "miscReloAllowInd": false,
      "mortgageDiffInd": false,
      "mortgageSubInd": false,
      "othOneTimePayInd": false,
      "permanentStorInd": false,
      "petShipInd": false,
      "reimMemberDuesInd": false,
      "repatFinalMoveInd": false,
      "repatHouseGoodInd": false,
      "repatMiscAllowInd": false,
      "repatTempLivingInd": false,
      "schoolSearchInd": false,
      "selfMoveInd": false,
      "settlingInInd": false,
      "surfSeaAirInd": false,
      "tutionEducationInd": false,
      "housingOtherInd": false,
      "movingOtherInd": false,
      "settlingOtherInd": false,
      "lifestyleOtherInd": false
      
    }
  }

  moveNext() {
    // this.router.navigate(['/policy/edit/policybenefits']);
    this.isNext = true;
    let requestObj;
    let benefitConfigObj;

    let IsNewPolicy = this.commonService.getItemFromMemory(CommonConstants.StorageKey.IsNewPolicy);

    if (IsNewPolicy) {
      requestObj = {
        'corporationPolicyId': this.companyId,
        'generalInfo': this.formObj.value
      }
    }
    else {
      requestObj = this.policyData;
      requestObj['generalInfo'] = this.formObj.value; //console.log('requestObj[generalInfo]: ', requestObj['generalInfo']);
    }

    if (this.formObj.valid) {
      this.policyService.setPolicyInfo(requestObj);
      benefitConfigObj = this.getPolicyBenefitConfigObj();
      this.policyService.setPolicyBenefitsConfig(benefitConfigObj);
      if(this.formObj.controls.coreFlexInd.value == 'Y' && this.formObj.controls.pointBasedFlexInd.value == 'Y')
      {
        this.commonService.setItemInMemory(CommonConstants.StorageKey.IsCoreFlex, true);
      }
      else{
        this.commonService.removeItem(CommonConstants.StorageKey.IsCoreFlex);
      }
      if (this.pointBasedChangeFlag || (IsNewPolicy && this.formObj.controls.coreFlexInd.value == 'Y')) {
        this.updateAndCreateAPICoreflex();
      } else {
        if (this.formObj.controls.coreFlexInd.value == 'Y' && this.formObj.controls.pointBasedFlexInd.value == 'Y') {
          this.router.navigate(['/policy/coreflex/edit/policySetup'], { queryParams: { id: this.companyId, bid: this.benefitId } });
        } else {
          this.commonService.removeItem(CommonConstants.StorageKey.IsCoreFlex);
          this.navigationService.setNavigationInfo(null);
          this.router.navigate(['/policy/edit/policybenefits'], { queryParams: { id: this.companyId, bid: this.benefitId } });
        }
      }
    } else {
      this.commonService.errorAlert(CommonConstants.Message.RequiredMissing);
    }
  }

  getPolicyBenefitConfigObj(): any {
    let currentEmp = JSON.parse(sessionStorage.getItem('user'));

    return {
      "version": 11,
      "policyTypeCode": this.formObj.get('policyTypeCode').value,
      "employeeTypeCode": this.formObj.get('employeeTypeCode').value,
      "homeownerTypeCode": this.formObj.get('homeownerTypeCode').value,
      "benefitPackageTypeCode": this.formObj.get('benefitPackageTypeCode').value,
      "cappedPolicyCode": this.formObj.get('cappedPolicyCode').value,
      "exchgLossGrossedUpInd": this.formObj.get('exchgLossGrossedUpInd').value,
      "exchgLossCurrencyCode": this.formObj.get('exchgLossCurrencyCode').value,
      "exchgLossMaxAmt": this.formObj.get('exchgLossMaxAmt').value,
      "exchgLossComment": this.formObj.get('exchgLossComment').value,
      "bankFeeComment": this.formObj.get('bankFeeComment').value,
      "bankFeePaidByCode": this.formObj.get('bankFeePaidByCode').value,
      "bankFeeGrossedUpInd": this.formObj.get('bankFeeGrossedUpInd').value,
      "bankFeeCurrencyCode": this.formObj.get('bankFeeCurrencyCode').value,
      "bankFeeMaxAmt": this.formObj.get('bankFeeMaxAmt').value,
      "expnCurrencyCode": this.formObj.get('expnCurrencyCode').value,
      "expnRcptReqIndvlAmt": this.formObj.get('expnRcptReqIndvlAmt').value,
      "expnRcptReqTotalAmt": this.formObj.get('expnRcptReqTotalAmt').value,
      "expnRcptReqInd": this.formObj.get('expnRcptReqInd').value,
      "exchgLossPaidByCode": this.formObj.get('exchgLossPaidByCode').value,
      "exchgLossInd": this.formObj.get('exchgLossInd').value,
      "bankFeeInd": this.formObj.get('bankFeeInd').value,
      "expnMgmtInd": this.formObj.get('expnMgmtInd').value,
      "grossUpInd": this.formObj.get('grossUpInd').value,
      "paidByCode": this.formObj.get('paidByCode').value,
      "createdBy": currentEmp.empId,
      "updatedBy": currentEmp.empId,
      "coreFlexInd": this.formObj.get('coreFlexInd').value,
      "pointBasedFlexInd": this.formObj.get('pointBasedFlexInd').value,
    
    };
  }

  expenseManagement_onChange() {
    if (this.formObj.controls.expnMgmtInd.value == true) {
      this.setFormValidator('expnRcptReqInd', Validators.required);
      this.setFormValidator('grossUpInd', Validators.required);
      this.setFormValidator('paidByCode', Validators.required);
      this.setFormValidator('bankFeeInd', Validators.required);
      this.setFormValidator('exchgLossInd', Validators.required);
    } else if (this.formObj.controls.expnMgmtInd.value == false) {
      this.setFormValidator('expnRcptReqInd', null);
      this.setFormValidator('grossUpInd', null);
      this.setFormValidator('paidByCode', null);
      this.setFormValidator('bankFeeInd', null);
      this.setFormValidator('bankFeeGrossedUpInd', null);
      this.setFormValidator('bankFeePaidByCode', null);
      this.setFormValidator('exchgLossInd', null);
      this.setFormValidator('exchgLossGrossedUpInd', null);
      this.setFormValidator('exchgLossPaidByCode', null);
      this.formObj.get('expnRcptReqInd').setValue(null);
      this.formObj.get('grossUpInd').setValue(null);
      this.formObj.get('paidByCode').setValue(null);
      this.formObj.get('bankFeeInd').setValue(null);
      this.formObj.get('bankFeeGrossedUpInd').setValue(null);
      this.formObj.get('bankFeePaidByCode').setValue(null);
      this.formObj.get('exchgLossInd').setValue(null);
      this.formObj.get('exchgLossGrossedUpInd').setValue(null);
      this.formObj.get('exchgLossPaidByCode').setValue(null);
      this.formObj.get('expnCurrencyCode').setValue(null);
      this.formObj.get('expnRcptReqTotalAmt').setValue(null);
      this.formObj.get('expnRcptReqIndvlAmt').setValue(null);
      this.formObj.get('bankFeeMaxAmt').setValue(null);
      this.formObj.get('bankFeeCurrencyCode').setValue(null);
      this.formObj.get('bankFeeComment').setValue(null);
      this.formObj.get('exchgLossMaxAmt').setValue(null);
      this.formObj.get('exchgLossCurrencyCode').setValue(null);
      this.formObj.get('exchgLossComment').setValue(null);
      this.formObj.updateValueAndValidity();
    } else {
      this.setFormValidator('expnRcptReqInd', null);
      this.setFormValidator('grossUpInd', null);
      this.setFormValidator('paidByCode', null);
      this.setFormValidator('bankFeeInd', null);
      this.setFormValidator('bankFeeGrossedUpInd', null);
      this.setFormValidator('bankFeePaidByCode', null);
      this.setFormValidator('exchgLossInd', null);
      this.setFormValidator('exchgLossGrossedUpInd', null);
      this.setFormValidator('exchgLossPaidByCode', null);
    }

    // Bank Fee Validation
    if (this.form.bankFeeInd.value == true) {
      this.setFormValidator('bankFeeGrossedUpInd', Validators.required);
      this.setFormValidator('bankFeePaidByCode', Validators.required);
    }
    else if (this.form.bankFeeInd.value == false) {
      this.setFormValidator('bankFeeGrossedUpInd', null);
      this.setFormValidator('bankFeePaidByCode', null);
      this.formObj.get('bankFeeGrossedUpInd').setValue(null);
      this.formObj.get('bankFeePaidByCode').setValue(null);
      this.formObj.get('bankFeeMaxAmt').setValue(null);
      this.formObj.get('bankFeeCurrencyCode').setValue(null);
      this.formObj.get('bankFeeComment').setValue(null);
      this.formObj.updateValueAndValidity();
    }
    else {
      this.setFormValidator('bankFeeGrossedUpInd', null);
      this.setFormValidator('bankFeePaidByCode', null);
    }

    // Currency Exchange Loss Validation

    if (this.form.exchgLossInd.value == true) {
      this.setFormValidator('exchgLossGrossedUpInd', Validators.required);
      this.setFormValidator('exchgLossPaidByCode', Validators.required);
    } else if (this.form.exchgLossInd.value == false) {
      this.setFormValidator('exchgLossGrossedUpInd', null);
      this.setFormValidator('exchgLossPaidByCode', null);
      this.formObj.get('exchgLossGrossedUpInd').setValue(null);
      this.formObj.get('exchgLossPaidByCode').setValue(null);
      this.formObj.get('exchgLossMaxAmt').setValue(null);
      this.formObj.get('exchgLossCurrencyCode').setValue(null);
      this.formObj.get('exchgLossComment').setValue(null);
      this.formObj.updateValueAndValidity();
    }
    else {
      this.setFormValidator('exchgLossGrossedUpInd', null);
      this.setFormValidator('exchgLossPaidByCode', null);
    }
  }

  onEmployeeType_change(selectedObj) {
    if (this.policyData && this.policyData['generalInfo']) {
      if (this.policyData['generalInfo']['employeeTypeCode'] == 'BOTHDIFF' && selectedObj.value != 'BOTHDIFF') {
        Swal.fire(this.commonService.confirmAlert(CommonConstants.Message.DataLost, "Policy Benefit App")).then((result) => {
          if (result.value) {
            this.commonService.setItemInMemory(CommonConstants.StorageKey.DeleteAllBenefits, true);
          }
          else {
            this.formObj.get('employeeTypeCode').patchValue('BOTHDIFF');
            this.commonService.removeItem(CommonConstants.StorageKey.DeleteAllBenefits);
          }
        });
      }
      else {
        this.commonService.removeItem(CommonConstants.StorageKey.DeleteAllBenefits);
      }
    }
  }

  onHomeOwnerType_change(selectedObj) {
    if (this.policyData && this.policyData['generalInfo']) {
      if (this.policyData['generalInfo']['homeownerTypeCode'] == 'BOTHDIFF' && selectedObj.value != 'BOTHDIFF') {
        Swal.fire(this.commonService.confirmAlert(CommonConstants.Message.DataLost, "Policy Benefit App")).then((result) => {
          if (result.value) {
            this.commonService.setItemInMemory(CommonConstants.StorageKey.DeleteAllBenefits, true);
          }
          else {
            this.formObj.get('homeownerTypeCode').patchValue('BOTHDIFF');
            this.commonService.removeItem(CommonConstants.StorageKey.DeleteAllBenefits);
          }
        });
      }
      else {
        this.commonService.removeItem(CommonConstants.StorageKey.DeleteAllBenefits);
      }
    }
  }

  onGrossupChange() {
    if (this.formObj.controls.grossUpInd.value == true) {
      this.formObj.get('bankFeeGrossedUpInd').setValue(true);
      this.formObj.get('exchgLossGrossedUpInd').setValue(true);
    } else {
      this.formObj.get('bankFeeGrossedUpInd').setValue(false);
      this.formObj.get('exchgLossGrossedUpInd').setValue(false);
    }
  }

  onRemburseChange() {
    if (this.formObj.controls.paidByCode.value == 'AIRES') {
      this.formObj.get('bankFeePaidByCode').setValue('AIRES');
      this.formObj.get('exchgLossPaidByCode').setValue('AIRES');
    } else {
      this.formObj.get('bankFeePaidByCode').setValue('CLIENT');
      this.formObj.get('exchgLossPaidByCode').setValue('CLIENT');
    }
  }

  exit() {
    Swal.fire(this.commonService.confirmAlert(CommonConstants.Message.ExitMsg, "Policy Benefit App")).then((result) => {
      if (result.value) {
        this.router.navigate(['/viewPolicy']);
      }
    });
  }

  onPointBasedChange(event) {
    if (!this.benefitId) return;
    let localData = this.commonService.getItemFromMemory('pointBasedFlexInd');

    if (localData == event.value){
      this.pointBasedChangeFlag = false;
      return
    } ;

    if (event.value == 'Y') {
      Swal.fire(this.commonService.confirmAlert(CommonConstants.Message.SwapPdtToCoreflex, "Policy Benefit App")).then((result) => {
        if (result.value) {
          this.pointBasedChangeFlag = true;
        } else {
          this.formObj.get('pointBasedFlexInd').setValue('N');
          this.pointBasedChangeFlag = false;
        }
      });
    } else if (event.value == 'N') {
      Swal.fire(this.commonService.confirmAlert(CommonConstants.Message.SwapCoreflexToPdt, "Policy Benefit App")).then((result) => {
        if (result.value) {
          this.pointBasedChangeFlag = true;
        } else {
          this.formObj.get('pointBasedFlexInd').setValue('Y');
          this.pointBasedChangeFlag = false;
        }
      });
    }
  }

  updateAndCreateAPICoreflex() {
    let benefitConfigObj = this.getPolicyBenefitConfigObj();
    let localData = this.commonService.getItemFromMemory('pointBasedFlexInd');
    if (localData == this.formObj.get('pointBasedFlexInd').value) return;
    let currentEmp = JSON.parse(sessionStorage.getItem('user'));
    const postPayload = {
      ...this.policyBenefitsConfigData,
      ...this.formObj.value
    }
    postPayload["createdBy"] = currentEmp.empId;
    postPayload["updatedBy"] = currentEmp.empId;
    
   

    let putPayload = Object.assign({}, postPayload);
    putPayload.pointBasedFlexInd = !(localData == undefined || localData == "undefined" || localData == null || localData == "null") ? localData : this.formObj.get('pointBasedFlexInd').value;

    if (this.pointBasedChangeFlag) {
      this.ngxService.start();
      this.save$ = this.policyBenefitCategoryService.updateBenefitsConfig(this.companyId, this.benefitId, putPayload).subscribe({
        next: (response: any) => {
          if (response && response.data) {
            this.commonService.removeItem(CommonConstants.StorageKey.DeleteAllBenefits);
            this.save$ = this.policyBenefitCategoryService.saveBenefits(this.companyId, postPayload).subscribe({
              next: (response: any) => {
                if (response && response.data) {
                  this.benefitId = response.data.policyBenefitsConfigId;
                  if (this.formObj.controls.coreFlexInd.value == 'Y' && this.formObj.controls.pointBasedFlexInd.value == 'Y') {
                    this.router.navigate(['/policy/coreflex/edit/policySetup'], { queryParams: { id: this.companyId, bid: this.benefitId } });
                  } else {
                    this.commonService.removeItem(CommonConstants.StorageKey.IsCoreFlex);
                    this.commonService.setItemInMemory('coreflexToPDT', true);
                    this.navigationService.setNavigationInfo(null);
                    this.router.navigate(['/policy/edit/policybenefits'], { queryParams: { id: this.companyId, bid: this.benefitId } });
                  }
                }
              }, error: error => {
                this.ngxService.stop();
              }
            });
          }
          this.ngxService.stop();
        }, error: error => {
          this.ngxService.stop();
        }
      });
    } else {
      this.ngxService.start();
      this.save$ = this.policyBenefitCategoryService.saveBenefits(this.companyId, postPayload).subscribe({
        next: (response: any) => {
          if (response && response.data) {
            this.benefitId = response.data.policyBenefitsConfigId;
            this.commonService.removeItem(CommonConstants.StorageKey.DeleteAllBenefits);
            if (this.formObj.controls.coreFlexInd.value == 'Y' && this.formObj.controls.pointBasedFlexInd.value == 'Y') {
              this.router.navigate(['/policy/coreflex/edit/policySetup'], { queryParams: { id: this.companyId, bid: this.benefitId } });
            } else {
              this.commonService.removeItem(CommonConstants.StorageKey.IsCoreFlex);
              this.commonService.removeItem(CommonConstants.StorageKey.IsNewPolicy);
              this.commonService.setItemInMemory('coreflexToPDT', true);
              this.navigationService.setNavigationInfo(null);
              this.router.navigate(['/policy/edit/policybenefits'], { queryParams: { id: this.companyId, bid: this.benefitId } });
            }
          }
          this.ngxService.stop();
        }, error: error => {
          this.ngxService.stop();
        }
      });
    }
  }

  ngOnDestroy(): void {
    if (this.policyDataSub$) {
      this.policyDataSub$.unsubscribe();
    }
    localStorage.removeItem('info');

    if (this.policies$)
      this.policies$.unsubscribe();

    if (this.routeSub$)
      this.routeSub$.unsubscribe();

    if (this.save$)
      this.save$.unsubscribe();
  }

}
