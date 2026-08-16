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

import { CurrencyTypeList, MaxNoOfAutoList } from '@app/policy/data';

/*

* Description: This component is used for saving Onetime Payment Auto Loss on Sale

* Author: Vinit

* Date: April 5, 2021

*/

@Component({
  selector: 'app-auto-loss-on-sale',
  templateUrl: './auto-loss-on-sale.component.html',
  styleUrls: ['./auto-loss-on-sale.component.css']
})
export class AutoLossOnSaleComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

  // Variable Declaration
  @Input() notified: Subject<boolean>;
  @Input() tabName: string;
  @Input() factoryObj: TabFactory;
  @Input() parentForm: string;
  @Output() onSaveSubmitClick = new EventEmitter<any>();

  currencyList = CurrencyTypeList;
  maxNoOfAutoList = MaxNoOfAutoList;
  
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
    this.prePopulateFields('grossup', 'paidBy', 'showCoreFlexField'); 

    // This line will get the Tab Code from the factory and push it in form object
    if(this.factoryObj)
      this.formObj.get('differType').patchValue(this.factoryObj.getTabValue(this.tabName));
      
    //Set Tab Data
    if(this.factoryObj)
      this.setTabFormData(this.formObj, this.parentForm, 'autoLossOnSaleList', this.factoryObj.getTabValue(this.tabName));
    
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
      maxNoAuto: [, Validators.required],
      maxNumOfAutoOther: [''],
      maxAmountPerAuto: [null],
      currency: [],
      grossup: ['', Validators.required],
      paidBy: ['', Validators.required],
      paidByOther: [],
      coreFlexBenefit: [''],
      comment: [''],
      benefitNotAuthorized: []
    });
  }

  maxNumOfAutoOther_onChange() {
    if (this.formObj.controls.maxNoAuto.value == 'OTHER') {
      this.setFormValidator('maxNumOfAutoOther', Validators.required);
    } else {
      this.setFormValidator('maxNumOfAutoOther', null);
    }
  }

  paidByOther_onChange() {
    if (this.formObj.controls.paidBy.value == 'OTHER') {
      this.setFormValidator('paidByOther', Validators.required);
    } else {
      this.setFormValidator('paidByOther', null);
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
