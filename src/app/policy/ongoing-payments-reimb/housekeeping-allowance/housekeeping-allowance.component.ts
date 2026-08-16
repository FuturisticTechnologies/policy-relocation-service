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

* Description: This component is used for saving Ongoing Payment At Sea Allowance

* Author: Vinit

* Date: March 9, 2021

*/

@Component({
  selector: 'app-housekeeping-allowance',
  templateUrl: './housekeeping-allowance.component.html',
  styleUrls: ['./housekeeping-allowance.component.css']
})
export class HousekeepingAllowanceComponent extends BaseComponent implements OnInit, OnDestroy {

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
    this.prePopulateFields('hkeepingGrossedUp', 'hkeepingPaidBy', 'showCoreFlexField');

    if (this.formObj.controls.showCoreFlexField.value) {
      this.setFormValidator('hkeepingCoreOrFlexBenefit', Validators.required);
    } else {
      this.setFormValidator('hkeepingCoreOrFlexBenefit', null);
    }


    // This line will get the Tab Code from the factory and push it in form object
    if(this.factoryObj)
      this.formObj.get('differType').patchValue(this.factoryObj.getTabValue(this.tabName));  

    //Set Tab Data
    if(this.factoryObj)
      this.setTabFormData(this.formObj, this.parentForm, 'housekeepingAllowanceList', this.factoryObj.getTabValue(this.tabName));
    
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
      hkeepingCalculationMethod: [, Validators.required],
      hkeepingCalculationMethodOther: [],
      hkeepingFrequency: ['MONTHLY'],
      hkeepingMaxAmount: [],
      hkeepingFrequencyOther: [],
      hkeepingCurrency: [],
      hkeepingGrossedUp: ['', Validators.required],
      hkeepingPaidBy: ['', Validators.required],
      hkeepingPaidByOther: [],
      hkeepingCoreOrFlexBenefit: [],
      hkeepingComment: [],
      benefitNotAuthorized: []
    });
  }

  hkeepingCalculationMethodOther_onChange() {
    if (this.formObj.controls.hkeepingCalculationMethod.value == 'OTHER') {
      this.setFormValidator('hkeepingCalculationMethodOther', Validators.required);
    } else {
      this.setFormValidator('hkeepingCalculationMethodOther', null);
    }
  }

  hkeepingFrequencyOther_onChange() {
    if (this.formObj.controls.hkeepingFrequency.value == 'OTHER') {
      this.setFormValidator('hkeepingFrequencyOther', Validators.required);
    } else {
      this.setFormValidator('hkeepingFrequencyOther', null);
    }
  }

  hkeepingPaidByOther_onChange() {
    if (this.formObj.controls.hkeepingPaidBy.value == 'OTHER') {
      this.setFormValidator('hkeepingPaidByOther', Validators.required);
    } else {
      this.setFormValidator('hkeepingPaidByOther', null);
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
