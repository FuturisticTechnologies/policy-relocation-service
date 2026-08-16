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

import { CurrencyTypeList, DurationList, FrequencyTypeList, PermDiemCalculationMethodsList } from '@app/policy/data';

/*

* Description: This component is used for saving Ongoing Payment Per Diem

* Author: Vinit

* Date: March 9, 2021

*/

@Component({
  selector: 'app-per-diem',
  templateUrl: './per-diem.component.html',
  styleUrls: ['./per-diem.component.css']
})
export class PerDiemComponent extends BaseComponent implements OnInit, OnDestroy {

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
  calculationMethodList = PermDiemCalculationMethodsList;
  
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
    this.prePopulateFields('perDiemGrossedUp', 'perDiemPaidBy', 'showCoreFlexField');

    if (this.formObj.controls.showCoreFlexField.value) {
      this.setFormValidator('perDiemCoreOrFlexBenefit', Validators.required);
    } else {
      this.setFormValidator('perDiemCoreOrFlexBenefit', null);
    }

    // This line will get the Tab Code from the factory and push it in form object
    if(this.factoryObj)
      this.formObj.get('differType').patchValue(this.factoryObj.getTabValue(this.tabName));  

    //Set Tab Data
    if(this.factoryObj)
      this.setTabFormData(this.formObj, this.parentForm, 'perdiemList', this.factoryObj.getTabValue(this.tabName));
    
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
      perDiemCalculationMethod: [, Validators.required],
      perDiemCalculationMethodOther: [],
      perDiemFrequency: ['DAILY'],
      perDiemFrequencyOther: [],
      perDiemMaxAmount: [],
      perDiemCurrency: [],
      perDiemGrossedUp: ['', Validators.required],
      perDiemPaidBy: ['', Validators.required],
      perDiemPaidByOther: [],
      perDiemCoreOrFlexBenefit: [],
      perDiemComment: [],
      benefitNotAuthorized: []
    });
  }

  perDiemCalculationMethodOther_onChange() {
    if (this.formObj.controls.perDiemCalculationMethod.value == 'OTHER') {
      this.setFormValidator('perDiemCalculationMethodOther', Validators.required);
    } else {
      this.setFormValidator('perDiemCalculationMethodOther', null);
    }
  }

  perDiemFrequencyOther_onChange() {
    if (this.formObj.controls.perDiemFrequency.value == 'OTHER') {
      this.setFormValidator('perDiemFrequencyOther', Validators.required);
    } else {
      this.setFormValidator('perDiemFrequencyOther', null);
    }
  }

  perDiemPaidByOther_onChange() {
    if (this.formObj.controls.perDiemPaidBy.value == 'OTHER') {
      this.setFormValidator('perDiemPaidByOther', Validators.required);
    } else {
      this.setFormValidator('perDiemPaidByOther', null);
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
