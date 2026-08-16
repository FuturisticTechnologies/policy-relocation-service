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

* Description: This component is used for saving Ongoing Payment Mobility Premium

* Author: Vinit

* Date: March 9, 2021

*/

@Component({
  selector: 'app-mobility-premium',
  templateUrl: './mobility-premium.component.html',
  styleUrls: ['./mobility-premium.component.css']
})
export class MobilityPremiumComponent extends BaseComponent implements OnInit, OnDestroy {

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
    this.prePopulateFields('mobilityGrossedUp', 'mobilityPaidBy', 'showCoreFlexField');

    if (this.formObj.controls.showCoreFlexField.value) {
      this.setFormValidator('mobilityCoreOrFlexBenefit', Validators.required);
    } else {
      this.setFormValidator('mobilityCoreOrFlexBenefit', null);
    }

    // This line will get the Tab Code from the factory and push it in form object
    if(this.factoryObj)
      this.formObj.get('differType').patchValue(this.factoryObj.getTabValue(this.tabName));  

    //Set Tab Data
    if(this.factoryObj)
      this.setTabFormData(this.formObj, this.parentForm, 'mobilityPremiumList', this.factoryObj.getTabValue(this.tabName));
    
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
      mobilityMaxAmount: [''],
      mobilityCalculationMethod: [, Validators.required],
      mobilityCalculationMethodOther: [],
      mobilityCurrency: [],
      mobilityFrequency: ['MONTHLY'],
      mobilityFrequencyOther: [],
      mobilityGrossedUp: ['', Validators.required],
      mobilityPaidBy: ['', Validators.required],
      mobilityPaidByOther: [],
      mobilityCoreOrFlexBenefit: [],
      mobilityComment: [],
      benefitNotAuthorized: []
    });
  }

  mobilityCalculationMethodOther_onChange() {
    if (this.formObj.controls.mobilityCalculationMethod.value == 'OTHER') {
      this.setFormValidator('mobilityCalculationMethodOther', Validators.required);
    } else {
      this.setFormValidator('mobilityCalculationMethodOther', null);
    }
  }

  mobilityFrequencyOther_onChange() {
    if (this.formObj.controls.mobilityFrequency.value == 'OTHER') {
      this.setFormValidator('mobilityFrequencyOther', Validators.required);
    } else {
      this.setFormValidator('mobilityFrequencyOther', null);
    }
  }

  mobilityPaidByOther_onChange() {
    if (this.formObj.controls.mobilityPaidBy.value == 'OTHER') {
      this.setFormValidator('mobilityPaidByOther', Validators.required);
    } else {
      this.setFormValidator('mobilityPaidByOther', null);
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
