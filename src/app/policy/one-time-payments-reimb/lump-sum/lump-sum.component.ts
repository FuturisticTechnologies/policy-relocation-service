import { Component, OnInit, OnDestroy, Input, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';


// Service Import
import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';

import { TabFactory } from '@app/policy/classes';
import { CommonConstants } from '@app/core/commonConstants/constants';
import { Subject, Subscription } from 'rxjs';

import { BaseComponent } from '@app/policy/base/base.component';

import { CurrencyTypeList, FrequencyTypeList, LumpsumCalculationMethodsList, PaymentTime, WeeksBeforeStart } from '@app/policy/data';

/*
* Description: This component is used for saving Onetime Payment Lumpsum
* Author: Vinit
* Date: March 5, 2021
*/

@Component({
  selector: 'app-lump-sum',
  templateUrl: './lump-sum.component.html',
  styleUrls: ['./lump-sum.component.css']
})
export class LumpSumComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

  // Variable Declaration
  @Input() notified: Subject<boolean>;
  @Input() tabName: string;
  @Input() factoryObj: TabFactory;
  @Input() parentForm: string;
  @Output() onSaveSubmitClick = new EventEmitter<any>();

  currencyList = CurrencyTypeList;
  calculationMethodList = LumpsumCalculationMethodsList;
  paymentFrequency = FrequencyTypeList;
  paymentTime = PaymentTime;
  weeksBeforeStart = WeeksBeforeStart;
  
 // Constructor
 constructor(
  public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService ) { 
    super(router, fb, policyService, navigationService);
  }

  ngOnInit(): void {
    this.createMainForm();  
    this.prePopulateFields('lumSumGrossedUp', 'lumSumPaidBy', 'showCoreFlexField');

    if (this.formObj.controls.showCoreFlexField.value) {
      this.setFormValidator('lumSumCoreOrFlexBenefit', Validators.required);
    } else {
      this.setFormValidator('lumSumCoreOrFlexBenefit', null);
    }

    // This line will get the Tab Code from the factory and push it in form object
    if(this.factoryObj)
      this.formObj.get('differType').patchValue(this.factoryObj.getTabValue(this.tabName));
      
    //Set Tab Data
    if(this.factoryObj)
      this.setTabFormData(this.formObj, this.parentForm, 'lumpsumList', this.factoryObj.getTabValue(this.tabName));
    
    if (this.notified) {
      this.notified.subscribe(v => {        
        this.isNext = true;
        this.benefitNotAuthorized_onChange();
        
        this.factoryObj.formValid = this.formObj.valid;
        if(this.formObj.valid)
          this.onSaveSubmitClick.emit(this.formObj.value);
        else if(this.formObj.invalid) {  
           //this.commonService.errorAlert(CommonConstants.Message.RequiredMissing); 
            this.factoryObj.setInvalidTabs(this.tabName, this.formObj);
        }
      });
    }   
  }

   // This method is used to create Reactive Form.
  createMainForm() {
    this.formObj = this.fb.group( {
      showCoreFlexField: [],
      differType: [this.tabName],      
      lumSumCalMethod: [, Validators.required],
      lumSumCalMethodOther: [],
      lumSumMaxAmount: [],
      lumSumCurrency: ['USD', null],
      lumSumFrequency: ['ONETIME', null],
      paymentTime: [, Validators.required],
      paymentTimeOther: [],
      weeksBeforeStart: [],
      weeksBeforeStartOther: [],
      lumSumGrossedUp: ['', Validators.required],
      lumSumPaidBy: ['', Validators.required],
      lumSumPaidByOther: [],
      lumSumComment: [],
      lumSumCoreOrFlexBenefit: [],
      benefitNotAuthorized: []
    });
  }

  lumSumCalMethod_onChange() {
    if (this.formObj.controls.lumSumCalMethod.value == 'OTHER') {
      this.setFormValidator('lumSumCalMethodOther', Validators.required);
    } else {
      this.setFormValidator('lumSumCalMethodOther', null);
    }
  }

  paymentTime_onChange() {
    if (this.formObj.controls.paymentTime.value == 'OTHER') {
      this.setFormValidator('paymentTimeOther', Validators.required);
      this.setFormValidator('weeksBeforeStart', null);
      this.setFormValidator('weeksBeforeStartOther', null);
      this.setFormValue('weeksBeforeStart', null);

    } else if(this.formObj.controls.paymentTime.value == 'BEFSTART') {
      this.setFormValidator('weeksBeforeStart', Validators.required);
      this.setFormValidator('paymentTimeOther', null);
      this.setFormValidator('weeksBeforeStartOther', null);

    } else {
      this.setFormValidator('weeksBeforeStart', null);
      this.setFormValidator('paymentTimeOther', null);
      this.setFormValidator('weeksBeforeStartOther', null);
      this.setFormValue('weeksBeforeStart', null);
    }
  }

  weeksBeforeStart_onChange() {
    if (this.formObj.controls.weeksBeforeStart.value == 'OTHER') {
      this.setFormValidator('weeksBeforeStartOther', Validators.required);
    } else {
      this.setFormValidator('weeksBeforeStartOther', null);
    }
  }

  lumSumPaidByOther_onChange() {
    if (this.formObj.controls.lumSumPaidBy.value == 'OTHER') {
      this.setFormValidator('lumSumPaidByOther', Validators.required);
    } else {
      this.setFormValidator('lumSumPaidByOther', null);
    }
  }

  benefitNotAuthorized_onChange() {
    if(this.formObj.controls.benefitNotAuthorized.value) {
      this.removeDynamicFormValidation(); 
    } else {
      this.setDynamicFormValidation();
    }
  }

  ngOnDestroy(): void {
    super.ngOnDestroy();

  }

}
