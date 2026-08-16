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
import { CarTypeList } from '@app/policy/data';

/*

* Description: This component is used for saving Destination Services Auto Rental

* Author: Vinit

* Date: March 21, 2021

*/

@Component({
  selector: 'app-auto-rental',
  templateUrl: './auto-rental.component.html',
  styleUrls: ['./auto-rental.component.css']
})
export class AutoRentalComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

  // Variable Declaration
  @Input() notified: Subject<boolean>;
  @Input() tabName: string;
  @Input() factoryObj: TabFactory;
  @Input() parentForm: string;
  @Output() onSaveSubmitClick = new EventEmitter<any>();

  carTypeList = CarTypeList;
  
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
    this.prePopulateFields('autoRentalAssignGrossedUp', 'autoRentalAssignPaidBy', 'showCoreFlexField');

    if (this.formObj.controls.showCoreFlexField.value) {
      this.setFormValidator('autoRentalAssignCoreOrFlexBenefit', Validators.required);
    } else {
      this.setFormValidator('autoRentalAssignCoreOrFlexBenefit', null);
    }
    // This line will get the Tab Code from the factory and push it in form object
    if(this.factoryObj)
      this.formObj.get('differType').patchValue(this.factoryObj.getTabValue(this.tabName));
      
    //Set Tab Data
    if(this.factoryObj)
      this.setTabFormData(this.formObj, this.parentForm, 'autoRentalList', this.factoryObj.getTabValue(this.tabName));
    
    if (this.notified) {
      this.notified.subscribe(v => {        
        this.isNext = true;
        this.benefitNotAuthorized_onChange();
        
        this.factoryObj.formValid = this.formObj.valid;

        if(this.formObj.valid)
          this.onSaveSubmitClick.emit(this.formObj.value);
        else if(this.formObj.invalid)
         {  
           //his.commonService.errorAlert(CommonConstants.Message.RequiredMissing); 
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
      carType: [],
      carTypeOther: [],
      autoRentalAssignGrossedUp: [,Validators.required],
      autoRentalAssignPaidBy: [,Validators.required],
      autoRentalAssignPaidByOther: [],
      autoRentalAssignCoreOrFlexBenefit: [],
      autoRentalAssignComment: [''],
      benefitNotAuthorized: []
    });
  }

  carTypeOther_onChange() {
    if (this.formObj.controls.carType.value == 'OTHER') {
      this.setFormValidator('carTypeOther', Validators.required);
    } else {
      this.setFormValidator('carTypeOther', null);
    }
  }

  autoRentalAssignPaidByOther_onChange() {
    if (this.formObj.controls.autoRentalAssignPaidBy.value == 'OTHER') {
      this.setFormValidator('autoRentalAssignPaidByOther', Validators.required);
    } else {
      this.setFormValidator('autoRentalAssignPaidByOther', null);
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
