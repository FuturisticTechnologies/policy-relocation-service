import { Component, OnInit, OnDestroy, Input, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { FormGroup, FormBuilder, Validators, FormArray } from '@angular/forms';


// Service Import
import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';

import { CommonConstants } from '@app/core/commonConstants/constants';
import { Subject, Subscription } from 'rxjs';

import { BaseComponent } from '@app/policy/base/base.component';
import { CurrencyTypeList } from '@app/policy/data';
import { TabFactory } from '@app/policy/classes';

/*

* Description: This component is used for saving Home Purchase Closing Costs

* Author: Vinit

* Date: Feb 24, 2021

*/

@Component({
  selector: 'app-closing-costs',
  templateUrl: './closing-costs.component.html',
  styleUrls: ['./closing-costs.component.css']
})
export class ClosingCostsComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

  @Input() notified: Subject<boolean>;
  @Input() tabName: string;
  @Input() parentForm: string;
  @Input() factoryObj: TabFactory;
  @Output() onSaveSubmitClick = new EventEmitter<any>();

  currencyTypeList = CurrencyTypeList;

  subscription: Subscription;
  lenderCheckboxes = [
    { name: 'Quicken', value: 'QUICKEN' },
    { name: 'Chase', value: 'CHASE' },
    { name: 'Wells Fargo', value: 'WEFAR' },
    { name: 'Huntingdon', value: 'HUNTING' },
    { name: 'Other', value: 'OTHER' }
  ];
  flagOther:boolean = false;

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
    this.prePopulateFields('closingCostGrossup', 'closingCostPaidBy', 'showCoreFlexField');

    if (this.formObj.controls.showCoreFlexField.value) {
      this.setFormValidator('closingCostCoreOrFlexBenefit', Validators.required);
     } else {
      this.setFormValidator('closingCostCoreOrFlexBenefit', null);
     }
    
    // This line will get the Tab Code from the factory and push it in form object
    if(this.factoryObj)
      this.formObj.get('differType').patchValue(this.factoryObj.getTabValue(this.tabName));

    //Set Tab Data
    if(this.factoryObj)
      this.setTabFormData(this.formObj, this.parentForm, 'homePurchaseClosingCostList', this.factoryObj.getTabValue(this.tabName));
    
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

    const checkboxControl = (this.formObj.controls.preferredLenders as FormArray);
    this.subscription = checkboxControl.valueChanges.subscribe(checkbox => {
      checkboxControl.setValue(
        checkboxControl.value.map((value, i) => value ? this.lenderCheckboxes[i].value : false),
        { emitEvent: false }
      );
      checkboxControl.value.map((val) => {
        if(val == 'OTHER') { this.flagOther = true; }
      });
    });
  }

  // This method is used to create Reactive Form.
  createMainForm() {
    this.formObj = this.fb.group( {
      showCoreFlexField: [],
      differType: [this.tabName],      
      closingCostMaxPrice: [],
      closingCostCap: [''],
      closingCostCurrency: ['USD'],
      closingCostBillEligible: ['', Validators.required],
      closingCostGrossup: ['', Validators.required],
      closingCostPaidBy: ['', Validators.required],
      closingCostPaidByOther: [],
      closingCostCoreOrFlexBenefit: [''],
      closingCostComment: [''],
      preferredLenders: this.fb.array(this.lenderCheckboxes.map(x => false)),
      preferredLendersOther: [''],
      benefitNotAuthorized: []
    });
  }

  closingCostPaidByOther_onChange() {
    if (this.formObj.controls.closingCostPaidBy.value == 'OTHER') {
      this.setFormValidator('closingCostPaidByOther', Validators.required);
    } else {
      this.setFormValidator('closingCostPaidByOther', null);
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

    if(this.subscription)
      this.subscription.unsubscribe();   
    
  }


}
