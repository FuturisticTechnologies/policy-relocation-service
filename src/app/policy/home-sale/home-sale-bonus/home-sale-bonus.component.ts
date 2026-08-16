import { Component, OnInit, OnDestroy, Input, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';


// Service Import
import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';

import { CommonConstants } from '@app/core/commonConstants/constants';
import { Subject, Subscription } from 'rxjs';

import { BaseComponent } from '@app/policy/base/base.component';
import { CurrencyTypeList } from '@app/policy/data';
import { TabFactory } from '@app/policy/classes';

@Component({
  selector: 'app-home-sale-bonus',
  templateUrl: './home-sale-bonus.component.html',
  styleUrls: ['./home-sale-bonus.component.css']
})
export class HomeSaleBonusComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

  @Input() notified: Subject<boolean>;
  @Input() tabName: string;
  @Input() parentForm: string;
  @Input() factoryObj: TabFactory;
  @Output() onSaveSubmitClick = new EventEmitter<any>();

  currencyTypeList = CurrencyTypeList;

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
    this.prePopulateFields('bonusGrossedUp', 'bonusPaidBy', 'showCoreFlexField');

    if (this.formObj.controls.showCoreFlexField.value) {
      this.setFormValidator('bonusCoreOrFlexBenefit', Validators.required);
    } else {
      this.setFormValidator('bonusCoreOrFlexBenefit', null);
    }

    // This line will get the Tab Code from the factory and push it in form object
    if(this.factoryObj)
      this.formObj.get('differType').patchValue(this.factoryObj.getTabValue(this.tabName));

    //Set Tab Data
    if(this.factoryObj)
      this.setTabFormData(this.formObj, this.parentForm, 'bonusList', this.factoryObj.getTabValue(this.tabName));
    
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
      bonusOfHomeSaleAmount: [],
      bonusMaxAmount: [],
      bonusCurrency: [''],
      bonusGrossedUp: ['', Validators.required],
      bonusPaidBy: ['', Validators.required],
      bonusPaidByOther: [],
      bonusCoreOrFlexBenefit: [''],
      bonusComment: [''],
      paymentType: [],
      benefitNotAuthorized: []
    });
  }

  bonusPaidByOther_onChange() {
    if (this.formObj.controls.bonusPaidBy.value == 'OTHER') {
      this.setFormValidator('bonusPaidByOther', Validators.required);
    } else {
      this.setFormValidator('bonusPaidByOther', null);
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
