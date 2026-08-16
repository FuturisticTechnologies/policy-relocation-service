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

import { CurrencyTypeList, FrequencyTypeList, PaymentTime, ReloAllowanceCalculationMethod, WeeksBeforeStart } from '@app/policy/data';

/*

* Description: This component is used for saving Onetime Payment Miscllenious

* Author: Vinit

* Date: March 5, 2021

*/

@Component({
  selector: 'app-misc-relocation',
  templateUrl: './misc-relocation.component.html',
  styleUrls: ['./misc-relocation.component.css']
})
export class MiscRelocationComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

  // Variable Declaration
  @Input() notified: Subject<boolean>;
  @Input() tabName: string;
  @Input() factoryObj: TabFactory;
  @Input() parentForm: string;
  @Output() onSaveSubmitClick = new EventEmitter<any>();

  currencyList = CurrencyTypeList;
  calculationMethodList = ReloAllowanceCalculationMethod;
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
    this.prePopulateFields('miscGrossedUp', 'miscPaidBy', 'showCoreFlexField');

    if (this.formObj.controls.showCoreFlexField.value) {
      this.setFormValidator('miscCoreOrFlexBenefit', Validators.required);
    } else {
      this.setFormValidator('miscCoreOrFlexBenefit', null);
    }

    // This line will get the Tab Code from the factory and push it in form object
    if(this.factoryObj)
      this.formObj.get('differType').patchValue(this.factoryObj.getTabValue(this.tabName)); 
      
    //Set Tab Data
    if(this.factoryObj)
      this.setTabFormData(this.formObj, this.parentForm, 'miscRelocationAllowanceList', this.factoryObj.getTabValue(this.tabName));
    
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
      miscCalculationMethod: [, Validators.required],
      miscCalculationMethodOther: [],
      miscMaxAmount: [],
      miscCurrency: ['USD'],
      miscFrequency: ['ONETIME', null],
      paymentTime: [],
      paymentTimeOther: [],
      weeksBeforeStart: [],
      weeksBeforeStartOther: [],
      miscGrossedUp: ['', Validators.required],
      miscPaidBy: ['', Validators.required],
      miscPaidByOther: [],
      miscCoreOrFlexBenefit: [],
      miscComment: [],
      benefitNotAuthorized: []
    });
  }

  miscCalculationMethod_onChange() {
    if (this.formObj.controls.miscCalculationMethod.value == 'OTHER') {
      this.setFormValidator('miscCalculationMethodOther', Validators.required);
    } else {
      this.setFormValidator('miscCalculationMethodOther', null);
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

  miscPaidByOther_onChange() {
    if (this.formObj.controls.miscPaidBy.value == 'OTHER') {
      this.setFormValidator('miscPaidByOther', Validators.required);
    } else {
      this.setFormValidator('miscPaidByOther', null);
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
