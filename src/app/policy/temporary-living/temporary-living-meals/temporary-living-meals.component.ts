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

import { CurrencyTypeList, TemporaryLiving_LodgingAmount } from '@app/policy/data';

/*

* Description: This component is used for saving Language Training

* Author: Adesh

* Date: Mar 04, 2021

*/

@Component({
  selector: 'app-temporary-living-meals',
  templateUrl: './temporary-living-meals.component.html',
  styleUrls: ['./temporary-living-meals.component.scss']
})
export class TemporaryLivingMealsComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

  // Variable Declaration
  @Input() notified: Subject<boolean>;
  @Input() tabName: string;
  @Input() factoryObj: TabFactory;
  @Input() parentForm: string;
  @Output() onSaveSubmitClick = new EventEmitter<any>();

  currencyList = CurrencyTypeList;
  lodgingAmount = TemporaryLiving_LodgingAmount;

  // Constructor
  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService) {
    super(router, fb, policyService, navigationService);
  }

  ngOnInit(): void {
    this.createMainForm();
    this.prePopulateFields('mealsGrossedUp', 'mealsPaidBy', 'showCoreFlexField');
    this.onFormChanges();

    if (this.formObj.controls.showCoreFlexField.value) {
      this.setFormValidator('mealsCoreOrFlexBenefit', Validators.required);
    } else {
      this.setFormValidator('mealsCoreOrFlexBenefit', null);
    }

    // This line will get the Tab Code from the factory and push it in form object
    if (this.factoryObj)
      this.formObj.get('differType').patchValue(this.factoryObj.getTabValue(this.tabName));

    //Set Tab Data
    if(this.factoryObj)
      this.setTabFormData(this.formObj, this.parentForm, 'tempLivingMealsList', this.factoryObj.getTabValue(this.tabName));

    if (this.notified) {
      this.notified.subscribe(v => {
        this.isNext = true;
        this.benefitNotAuthorized_onChange();

        this.factoryObj.formValid = this.formObj.valid;

        if(this.formObj.valid)
          this.onSaveSubmitClick.emit(this.formObj.value);
        else if(this.formObj.invalid)
         {  
           //this.commonService.errorAlert(CommonConstants.Message.RequiredMissing); 
            this.factoryObj.setInvalidTabs(this.tabName, this.formObj);
        }
      });
    }
  }

  // This method is used to create Reactive Form.
  createMainForm() {
    this.formObj = this.fb.group({
      showCoreFlexField: [],
      differType: [this.tabName],
      mealsNoOfDays: [, Validators.required],
      mealsType: [, Validators.required],
      maxAmount: [],
      mealsMaxAmountTransferee: [],
      mealsMaxAmountOtherAdults: [],
      mealsMaxAmountChildren: [],
      mealsTransCurrency: [],
      mealsAdultCurrency: [],
      mealsChildCurrency: [],
      mealsTransfereeDetail: [],
      mealsAdultDetail: [],
      mealsChildDetail: [],
      mealsGrossedUp: [],
      mealsPaidBy: [],
      mealsPaidByOther: [],
      mealsComment: [],
      mealsCoreOrFlexBenefit: [],
      benefitNotAuthorized: []      
    });
  }

  onFormChanges() {
    this.formObj.get('mealsPaidBy').valueChanges.subscribe(selectedObj => {
      if(selectedObj === 'OTHER')
        this.setFormValidator('mealsPaidByOther', Validators.required);
      else
        this.setFormValidator('mealsPaidByOther', null);
    });
  }

  // mealsPaidByOther_onChange() {
  //   debugger;
  //   if (this.formObj.controls.mealsPaidBy.value == 'OTHER') {
  //     this.setFormValidator('mealsPaidByOther', Validators.required);
  //   } else {
  //     this.setFormValidator('mealsPaidByOther', null);
  //   }
  // }

  maxAmount_onChange() {
    if (this.formObj.controls.maxAmount.value == 'FLATAMT') {
      this.setFormValidator('mealsMaxAmountTransferee', Validators.required);
      this.setFormValidator('mealsMaxAmountOtherAdults', Validators.required);
      this.setFormValidator('mealsMaxAmountChildren', Validators.required);

    } else {
      this.setFormValidator('mealsMaxAmountTransferee', null);
      this.setFormValidator('mealsMaxAmountOtherAdults', null);
      this.setFormValidator('mealsMaxAmountChildren', null);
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
