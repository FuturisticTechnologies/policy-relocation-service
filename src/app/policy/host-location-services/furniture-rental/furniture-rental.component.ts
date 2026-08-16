import { Component, OnInit, OnDestroy, Input, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';

// Service Import
import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';

import { TabFactory } from '@app/policy/classes';
import { CommonConstants } from '@app/core/commonConstants/constants';
import { from, Subject, Subscription } from 'rxjs';

import { BaseComponent } from '@app/policy/base/base.component';
import { TypeDurationList } from '@app/policy/data';

/*

* Description: This component is used for saving Destination Services Airport Pickup

* Author: Vinit

* Date: March 21, 2021

*/

@Component({
  selector: 'app-furniture-rental',
  templateUrl: './furniture-rental.component.html',
  styleUrls: ['./furniture-rental.component.css']
})
export class FurnitureRentalComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

  // Variable Declaration
  @Input() notified: Subject<boolean>;
  @Input() tabName: string;
  @Input() factoryObj: TabFactory;
  @Input() parentForm: string;
  @Output() onSaveSubmitClick = new EventEmitter<any>();

  typeDurationList = TypeDurationList;
  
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
    this.prePopulateFields('furnitureRentalGrossedUp', 'furnitureRentalPaidBy', 'showCoreFlexField');

    if (this.formObj.controls.showCoreFlexField.value) {
      this.setFormValidator('furnitureRentalCoreOrFlexBenefit', Validators.required);
    } else {
      this.setFormValidator('furnitureRentalCoreOrFlexBenefit', null);
    }

    // This line will get the Tab Code from the factory and push it in form object
    if(this.factoryObj)
      this.formObj.get('differType').patchValue(this.factoryObj.getTabValue(this.tabName));
      
    //Set Tab Data
    if(this.factoryObj)
      this.setTabFormData(this.formObj, this.parentForm, 'furnitureServicesList', this.factoryObj.getTabValue(this.tabName));
    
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

  createMainForm() {
    this.formObj = this.fb.group( {
      showCoreFlexField: [],
      differType: [this.tabName],
      duration: [, Validators.required],
      durationOther: [],
      furnitureRentalGrossedUp: [,Validators.required],
      furnitureRentalPaidBy: [,Validators.required],
      furnitureRentalPaidByOther: [],
      furnitureRentalCoreOrFlexBenefit: [],
      furnitureRentalComment: [''],
      benefitNotAuthorized: []
    });
  }

  durationOther_onChange() {
    if (this.formObj.controls.duration.value == 'OTHER') {
      this.setFormValidator('durationOther', Validators.required);
    } else {
      this.setFormValidator('durationOther', null);
    }
  }

  furnitureRentalPaidByOther_onChange() {
    if (this.formObj.controls.furnitureRentalPaidBy.value == 'OTHER') {
      this.setFormValidator('furnitureRentalPaidByOther', Validators.required);
    } else {
      this.setFormValidator('furnitureRentalPaidByOther', null);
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
