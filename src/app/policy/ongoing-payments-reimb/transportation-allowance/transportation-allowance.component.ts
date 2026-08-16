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

import { CurrencyTypeList, DurationList, FrequencyTypeList, ColaCalculationMethodsList } from '@app/policy/data';

/*

* Description: This component is used for saving Ongoing Payment Transportation Allowance

* Author: Vinit

* Date: March 9, 2021

*/

@Component({
  selector: 'app-transportation-allowance',
  templateUrl: './transportation-allowance.component.html',
  styleUrls: ['./transportation-allowance.component.css']
})
export class TransportationAllowanceComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

  // Variable Declaration
  @Input() notified: Subject<boolean>;
  @Input() tabName: string;
  @Input() factoryObj: TabFactory;
  @Input() parentForm: string;
  @Output() onSaveSubmitClick = new EventEmitter<any>();

  currencyTypeList = CurrencyTypeList;
  durationList = DurationList;
  frequencyTypeList = FrequencyTypeList;
  calculationMethodList = ColaCalculationMethodsList;
  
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
    this.prePopulateFields('transGrossedUp', 'transPaidBy', 'showCoreFlexField');

    if (this.formObj.controls.showCoreFlexField.value) {
      this.setFormValidator('transCoreOrFlexBenefit', Validators.required);
    } else {
      this.setFormValidator('transCoreOrFlexBenefit', null);
    }


    // This line will get the Tab Code from the factory and push it in form object
    if(this.factoryObj)
      this.formObj.get('differType').patchValue(this.factoryObj.getTabValue(this.tabName));  

    //Set Tab Data
    if(this.factoryObj)
      this.setTabFormData(this.formObj, this.parentForm, 'transportationAllowanceList', this.factoryObj.getTabValue(this.tabName));
    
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
      transCalculationMethod: [, Validators.required],
      transCalculationMethodOther: [],
      transMaxAmount: [],
      transCurrency: [],
      transFrequency: ['MONTHLY'],
      transFrequencyOther: [],
      transGrossedUp: ['', Validators.required],
      transPaidBy: ['', Validators.required],
      transPaidByOther: [],
      transCoreOrFlexBenefit: [],
      transComment: [],
      benefitNotAuthorized: []
    });
  }

  transCalculationMethodOther_onChange() {
    if (this.formObj.controls.transCalculationMethod.value == 'OTHER') {
      this.setFormValidator('transCalculationMethodOther', Validators.required);
    } else {
      this.setFormValidator('transCalculationMethodOther', null);
    }
  }

  transFrequencyOther_onChange() {
    if (this.formObj.controls.transFrequency.value == 'OTHER') {
      this.setFormValidator('transFrequencyOther', Validators.required);
    } else {
      this.setFormValidator('transFrequencyOther', null);
    }
  }

  transPaidByOther_onChange() {
    if (this.formObj.controls.transPaidBy.value == 'OTHER') {
      this.setFormValidator('transPaidByOther', Validators.required);
    } else {
      this.setFormValidator('transPaidByOther', null);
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
