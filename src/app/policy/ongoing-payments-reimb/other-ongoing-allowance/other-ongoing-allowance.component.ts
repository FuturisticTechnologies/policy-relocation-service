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

* Description: This component is used for saving Ongoing Payment Other Ongoing Allowance

* Author: Vinit

* Date: March 9, 2021

*/

@Component({
  selector: 'app-other-ongoing-allowance',
  templateUrl: './other-ongoing-allowance.component.html',
  styleUrls: ['./other-ongoing-allowance.component.css']
})
export class OtherOngoingAllowanceComponent extends BaseComponent implements OnInit, OnDestroy {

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
    this.prePopulateFields('otherGrossedUp', 'otherPaidBy', 'showCoreFlexField');

    if (this.formObj.controls.showCoreFlexField.value) {
      this.setFormValidator('otherCoreOrFlexBenefit', Validators.required);
    } else {
      this.setFormValidator('otherCoreOrFlexBenefit', null);
    }

    // This line will get the Tab Code from the factory and push it in form object
    if(this.factoryObj)
      this.formObj.get('differType').patchValue(this.factoryObj.getTabValue(this.tabName));  

    //Set Tab Data
    if(this.factoryObj)
      this.setTabFormData(this.formObj, this.parentForm, 'otherOngoingAllowanceList', this.factoryObj.getTabValue(this.tabName));
    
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
      otherAllowanceDesc: ['', Validators.required],
      otherCalculationMethod: [, Validators.required],
      otherCalculationMethodOther: [],
      otherMaxAmount: [],
      otherCurrency: [],
      otherFrequency: ['MONTHLY'],
      otherFrequencyOther: [],
      otherGrossedUp: ['', Validators.required],
      otherPaidBy: ['', Validators.required],
      otherPaidByOther: [],
      otherCoreOrFlexBenefit: [],
      otherComment: [],
      benefitNotAuthorized: []
    });
  }

  otherCalculationMethodOther_onChange() {
    if (this.formObj.controls.otherCalculationMethod.value == 'OTHER') {
      this.setFormValidator('otherCalculationMethodOther', Validators.required);
    } else {
      this.setFormValidator('otherCalculationMethodOther', null);
    }
  }

  otherFrequencyOther_onChange() {
    if (this.formObj.controls.otherFrequency.value == 'OTHER') {
      this.setFormValidator('otherFrequencyOther', Validators.required);
    } else {
      this.setFormValidator('otherFrequencyOther', null);
    }
  }

  otherPaidByOther_onChange() {
    if (this.formObj.controls.otherPaidBy.value == 'OTHER') {
      this.setFormValidator('otherPaidByOther', Validators.required);
    } else {
      this.setFormValidator('otherPaidByOther', null);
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
