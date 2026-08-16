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

* Description: This component is used for saving Ongoing Payment Housing Allowance

* Author: Vinit

* Date: March 9, 2021

*/

@Component({
  selector: 'app-housing-allowance',
  templateUrl: './housing-allowance.component.html',
  styleUrls: ['./housing-allowance.component.css']
})
export class HousingAllowanceComponent extends BaseComponent implements OnInit, OnDestroy {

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
    this.prePopulateFields('housingGrossedUp', 'housingPaidBy', 'showCoreFlexField');

    if (this.formObj.controls.showCoreFlexField.value) {
      this.setFormValidator('housingCoreOrFlexBenefit', Validators.required);
    } else {
      this.setFormValidator('housingCoreOrFlexBenefit', null);
    }

    // This line will get the Tab Code from the factory and push it in form object
    if(this.factoryObj)
      this.formObj.get('differType').patchValue(this.factoryObj.getTabValue(this.tabName));  

    //Set Tab Data
    if(this.factoryObj)
      this.setTabFormData(this.formObj, this.parentForm, 'housingAllowanceList', this.factoryObj.getTabValue(this.tabName));
    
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
      housingCalculationMethod: [, Validators.required],
      housingCalculationMethodOther: [],
      housingMaxAmount: [],
      housingCurrency: [],
      housingFrequency: ['MONTHLY'],
      housingFrequencyOther: [],
      housingGrossedUp: ['', Validators.required],
      housingPaidBy: ['', Validators.required],
      housingPaidByOther: [],
      housingCoreOrFlexBenefit: [],
      housingComment: [],
      benefitNotAuthorized: []
    });
  }

  housingCalculationMethodOther_onChange() {
    if (this.formObj.controls.housingCalculationMethod.value == 'OTHER') {
      this.setFormValidator('housingCalculationMethodOther', Validators.required);
    } else {
      this.setFormValidator('housingCalculationMethodOther', null);
    }
  }

  housingFrequencyOther_onChange() {
    if (this.formObj.controls.housingFrequency.value == 'OTHER') {
      this.setFormValidator('housingFrequencyOther', Validators.required);
    } else {
      this.setFormValidator('housingFrequencyOther', null);
    }
  }

  housingPaidByOther_onChange() {
    if (this.formObj.controls.housingPaidBy.value == 'OTHER') {
      this.setFormValidator('housingPaidByOther', Validators.required);
    } else {
      this.setFormValidator('housingPaidByOther', null);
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
