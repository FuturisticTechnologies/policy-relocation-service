import { Component, OnInit } from '@angular/core';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { BaseComponent } from '@app/policy/base/base.component';
import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';
import { CommonConstants } from '@app/core/commonConstants/constants';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { getCurrencySymbol } from '@angular/common';
import Swal from "sweetalert2";

@Component({
  selector: 'app-core-flex-policy-setup',
  templateUrl: './core-flex-policy-setup.component.html',
  styleUrls: ['./core-flex-policy-setup.component.css']
})
export class CoreFlexPolicySetupComponent extends BaseComponent implements OnInit {

  formObj;
  public Rules;
  public Currencies;
  public prop = '';
  public fixedRule;
  public userDefined;
  public cashoutUI;
  public customCashout;
  public selectedCity;
  isNext = false;
  policyInfo: any;
  routeSub$: Subscription;
  config$: Subscription;
  policies$: Subscription;
  policyBenefitsConfigData = {};
  flexPolicySetupId: any;


  ngOnInit() {
    this.createMainForm();
    this.getRouteParams();
    this.getFlexSetupPolicyInfo(this.benefitId);
    // this.getSetupPolicyInfoWithId(this.benefitId);
  }
  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public navigationService: NavigationService,
    private activateRoute: ActivatedRoute,
    public commonService: CommonService,
    private ngxService: NgxUiLoaderService
  ) {
    super(router, fb, policyService, navigationService);
    this.Rules = [
      { id: 'Static/Fixed', name: 'STATIC' },
      // { id: 'Rule-based', name: 'RULE' },
      { id: 'User-defined', name: 'USERDEF' },
    ];
    this.Currencies = [
      { Code: "USD", Description: "United State Dollar", CountrtyCode: "US" },
      { Code: "INR", Description: "Indian rupee", CountrtyCode: "IN" }
    ];


  }

  getCurrencySymbol(CurrencyCode) {
    return getCurrencySymbol(CurrencyCode, "wide")
  }

  getCurrencyFlag(CountrtyCode) {
    return 'assets/CountryFlags/' + CountrtyCode + '.png'
  }

  // for creating policy setup form
  createMainForm() {
    this.formObj = this.fb.group({
      allowanceTypeCode: ['', [Validators.required]],
      benefitSelection: ['', [Validators.required]],
      flexSetupTypeCode: [null, [Validators.required]],
      staticPoints: ['', []],
      cashoutTypeCode: ['', [Validators.required]],
      currencyCode: ['USD', []],
      pointExchangeRate: ['', []],
      customCashoutName: ['', []],
      staticUnlimitedInd: ['', []],
      maxPortionPercentage: ['', []],
    });
  }
  // This method is used for getting the querystring id from url and call getPolicyData method
  getRouteParams() {
    this.routeSub$ = this.activateRoute.queryParams.subscribe(params => {
      this.companyId = parseInt(params['id']) | 0;
      this.benefitId = parseInt(params['bid']) | 0;

    });
  }
  getFlexSetupPolicyInfo(bid) {
    this.ngxService.start();
    this.policies$ = this.policyService.getFlexPolicySetup(bid).subscribe(data => {
      this.policyInfo = data;
      if (data.data) {
        this.flexPolicySetupId = data.data.flexPolicySetupId;
        this.setupRuleChange(data.data.flexSetupTypeCode);
        this.cashout_onChange(data.data.cashoutTypeCode);
        this.formObj.patchValue(data.data);
        this.StaticUnlimitedChange('edit');
       

      }
      this.ngxService.stop();

    });
  }

  // ** get api call to fill policy setup data  **//
  getSetupPolicyInfoWithId(bid) {
    if (this.flexPolicySetupId) {
      this.config$ = this.policyService.getFlexPolicySetup(bid).subscribe(data => {
        this.policyBenefitsConfigData = data;
        if (data) {
          this.formObj.patchValue(data);
          this.formObj.markAsTouched();
        }
      });

    }
  }

  staticPointsChange(controlName) {
    if(controlName=='staticPoints')
    {
      let valueToRound = this.formObj.controls.staticPoints.value;
      let step = 0.5;
      this.formObj.controls.staticPoints.setValue(Math.round(valueToRound / step) * step);
  
      if (this.formObj.controls.staticPoints.value > 0.5) {
        this.setFormValidator('staticUnlimitedInd', null);
      }
    }else{
      let valueToRound = this.formObj.controls.pointExchangeRate.value;
      let step = 0.5;
      this.formObj.controls.pointExchangeRate.setValue(Math.round(valueToRound / step) * step);
    }
    

  }


  StaticUnlimitedChange(Case?) {
    let unlimitedValue = this.formObj.controls.staticUnlimitedInd.value;
    let flexSetupType = this.formObj.controls.flexSetupTypeCode.value;
    
    if (unlimitedValue == true) {
    
      this.formObj.controls.staticPoints.setValue('');
      this.formObj.controls.staticPoints.disable();
      this.formObj.controls.cashoutTypeCode.setValue('NOCASHOT');
      this.formObj.controls.cashoutTypeCode.disable();
      this.setFormValidator('staticPoints', null);
      this.cashout_onChange('NOCASHOT');


    } else if(flexSetupType=="STATIC") {
      if(!Case)
      {
        this.formObj.controls.cashoutTypeCode.setValue('');
      }
      this.formObj.controls.staticPoints.enable();
      this.formObj.controls.cashoutTypeCode.enable();
      
      this.setFormValidator('staticPoints', [Validators.required, Validators.min(0.50), Validators.max(999.50)]);
     

    }

  }

  exit() {
    Swal.fire(this.commonService.confirmAlert(CommonConstants.Message.ExitMsg, "Policy Benefit App")).then((result) => {
      if (result.value) {
        this.router.navigate(['/viewPolicy']);
      }
    });
  }


  // ** post api call to save setup policy **//
  saveSetupPolicy() {

    this.ngxService.start();
    this.isNext = true;


    let IsNewPolicy = this.commonService.getItemFromMemory(CommonConstants.StorageKey.IsNewPolicy);

    if (this.formObj.valid) {

      let requestObj;
      
      requestObj = this.formObj.getRawValue();

      if (!this.flexPolicySetupId) {

        this.policyService.postFlexPolicySetup(this.benefitId, requestObj).subscribe({

          next: (response: any) => {

            if (response && response.data) {
              this.ngxService.stop();
              this.router.navigate(['/policy/coreflex/edit/policybenefits'], { queryParams: { id: this.companyId, bid: this.benefitId } });
              
            }

          },

          error: error => {
            this.ngxService.stop();
          }

        });

      }

      else {

        this.policyService.updatePolicySetup(this.benefitId, this.flexPolicySetupId, requestObj).subscribe({

          next: (response: any) => {

            if (response && response.data) {
              this.ngxService.stop();
              this.router.navigate(['/policy/coreflex/edit/policybenefits'], { queryParams: { id: this.companyId, bid: this.benefitId } });
              
            }

          },

          error: error => {
            this.ngxService.stop();
          }

        });

      }

    }

    else if (this.formObj.invalid) {
      this.ngxService.stop();
      this.commonService.errorAlert(CommonConstants.Message.RequiredMissing);
     
    }



  }

  //Rule ngselect on change function
  setupRuleChange(event) {
    if ((event.name == 'STATIC') || (event == 'STATIC')) {
      this.fixedRule = true;
      this.userDefined = false;
      this.cashoutUI = true;
      this.setFormValidator('staticPoints', [Validators.required, Validators.min(0.50), Validators.max(999.50)]);
      this.setFormValidator('staticUnlimitedInd', Validators.required);
      // this.formObj.controls.staticPoints.setValidators([Validators.required, Validators.min(0.50), Validators.max(999.50)]);
      // this.formObj.controls.staticPoints.updateValueAndValidity();
    
    }
    else if ((event.name == 'USERDEF') || (event == 'USERDEF')) {
      this.fixedRule = false
      this.userDefined = true;
      this.cashoutUI = true;
      this.setFormValidator('staticPoints',null);
      this.setFormValidator('staticUnlimitedInd',null);
    }
    else {
      this.cashoutUI = false;
      this.fixedRule = false;
      this.userDefined = false;
    }
  }
  //cashout radio on change function
  cashout_onChange(event) {
    if ((event.target && (event.target.value == 'AFTERREL' || event.target.value == 'PORTION')) || (event == 'AFTERREL' || event == 'PORTION')) {
      this.customCashout = true;
      this.setFormValidator('maxPortionPercentage', [Validators.required, Validators.max(100), Validators.min(1)]);
      // this.formObj.controls.maxPortionPercentage.setValidators([Validators.required, Validators.max(100), Validators.min(1)]);
      // this.formObj.controls.maxPortionPercentage.updateValueAndValidity();
      this.setFormValidator('customCashoutName', Validators.required);
      this.setFormValidator('pointExchangeRate', [Validators.required,Validators.min(0.50), Validators.max(999.50)]);
      // this.formObj.controls.pointExchangeRate.setValidators([Validators.required,Validators.min(0.50), Validators.max(999.50)]);
      // this.formObj.controls.pointExchangeRate.updateValueAndValidity();
      this.setFormValidator('currencyCode', Validators.required);
     

    }
    else {
      this.customCashout = false;
      this.setFormValidator('maxPortionPercentage', null);
      this.setFormValidator('customCashoutName', null);
      this.setFormValidator('pointExchangeRate', null);
      this.setFormValidator('currencyCode', null);
     
    }
  }

  // back button function for navigating to previous URL
  back() {
    this.router.navigateByUrl(`/policy/edit/generalinfo?id=${this.companyId}&bid=${this.benefitId}`);

  }


}
