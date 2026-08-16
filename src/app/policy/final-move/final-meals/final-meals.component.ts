import { Component, OnInit, OnDestroy, Input, EventEmitter, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';


// Service Import
import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';

import { TabFactory } from '@app/policy/classes';
import { CommonConstants } from '@app/core/commonConstants/constants';
import { Subject, Subscription } from 'rxjs';

import { BaseComponent } from '@app/policy/base/base.component';
import { CurrencyTypeList, FinalMealDurationTypeList, FinalMove_LodgingAmount, FinalMove_DurationTypeList } from '@app/policy/data';

import { FinalMoveService } from '../final-move.service';
/*

* Description: This component is used for saving Final Move Meals

* Author: Vinit

* Date: March 2, 2021

*/

@Component({
  selector: 'app-final-meals',
  templateUrl: './final-meals.component.html',
  styleUrls: ['./final-meals.component.css']
})
export class FinalMealsComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

  // Variable Declaration
  @Input() notified: Subject<boolean>;
  @Input() tabName: string;
  @Input() parentForm: string;
  @Input() factoryObj: TabFactory;
  @Output() onSaveSubmitClick = new EventEmitter<any>();

  currencyTypeList = CurrencyTypeList;
  finalMealDurationTypeList = FinalMove_DurationTypeList;
  maxAmountList  = FinalMove_LodgingAmount;

  routeFee$: Subscription;
  fmId: number;

 // Constructor
 constructor(
  public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private finalMoveService: FinalMoveService,
    private activateRoute: ActivatedRoute ) { 
    super(router, fb, policyService, navigationService);
  }

  ngOnInit(): void {
    this.createMainForm();  
    this.prePopulateFields('grossedUpInd', 'paidByCode', 'showCoreFlexField');

    if (this.formObj.controls.showCoreFlexField.value) {
      this.setFormValidator('feeCode', Validators.required);
    } else {
      this.setFormValidator('feeCode', null);
    }

    // This line will get the Tab Code from the factory and push it in form object
    if(this.factoryObj)
      this.formObj.get('differTypeCode').patchValue(this.factoryObj.getTabValue(this.tabName));  
    
    //Set Tab Data
    if(this.factoryObj)
    this.setTabFormData(this.formObj, this.parentForm, 'finalMoveMealsList', this.factoryObj.getTabValue(this.tabName));
    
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
      finalMoveMealsId:[],
      showCoreFlexField: [],
      differTypeCode: [this.tabName],      
      numOfDay: [],
      maxAmountEe: [],
      maxAmountAdult: [],
      maxAmountChild: [''],
      currencyCodeEe: [],
      currencyCodeAdult: [],
      currencyCodeChild: [],
      detailEeCode: [],
      detailAdultCode: [],
      detailChildCode: [],
      grossedUpInd: [, Validators.required],
      paidByCode: ['', Validators.required],
      paidByOther: [],
      feeCode: [],
      benefitComment: [],
      finalMoveDurationCode: [, Validators.required],
      mealTypeCode: [],
      maxAmountCode: [],
      benefitAuthorizedInd: [true]
    });
    // this.formObj = this.fb.group( {
    //   showCoreFlexField: [],
    //   differType: [this.tabName],      
    //   mealsNoOfDays: [],
    //   mealsMaxAmountTransferee: [],
    //   mealsMaxAmountOtherAdults: [],
    //   mealsMaxAmountChild: [''],
    //   mealsCurrencyTransferee: [],
    //   mealsCurrencyAdult: [],
    //   mealsCurrencyChild: [],
    //   mealsDetailTransferee: [],
    //   mealsDetailAdult: [],
    //   mealsDetailChild: [],
    //   mealsGrossup: ['', Validators.required],
    //   mealsPaidBy: ['', Validators.required],
    //   mealsPaidByOther: [],
    //   mealsCoreFlexBenefit: [],
    //   mealsComments: [],
    //   duration: [, Validators.required],
    //   durationOther: [],
    //   types: [],
    //   maxAmount: [],
    //   benefitNotAuthorized: []
    // });
  }

  mealsPaidByOther_onChange() {
    if (this.formObj.controls.paidByCode.value == 'OTHER') {
      this.setFormValidator('paidByOther', Validators.required);
    } else {
      this.setFormValidator('paidByOther', null);
    }
  }

  mealsDuration_onChange () {
    if (this.formObj.controls.finalMoveDurationCode.value == 'OTHER') {
      //this.setFormValidator('durationOther', Validators.required);
      this.setFormValidator('numOfDay', null);
    } else if (this.formObj.controls.finalMoveDurationCode.value == 'NUMNIGHT') {
      //this.setFormValidator('durationOther', null);
      this.setFormValidator('numOfDay', Validators.required);
    } else {
      //this.setFormValidator('durationOther', null);
      this.setFormValidator('numOfDay', null);
    }
  }
  
  benefitNotAuthorized_onChange() {
    if(!this.formObj.controls.benefitAuthorizedInd.value) {
      this.removeDynamicFormValidation(); 
    } else {
      this.setDynamicFormValidation();
    }
  }

  ngOnDestroy(): void {
    super.ngOnDestroy();

    if(this.routeFee$)
      this.routeFee$.unsubscribe();

  }

}
