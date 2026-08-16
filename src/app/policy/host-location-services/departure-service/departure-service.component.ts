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
import { NumberOfDayList } from '@app/policy/data'

/*

* Description: This component is used for saving Destination Services Departure Pickup

* Author: Vinit

* Date: March 21, 2021

*/

@Component({
  selector: 'app-departure-service',
  templateUrl: './departure-service.component.html',
  styleUrls: ['./departure-service.component.css']
})
export class DepartureServiceComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

  // Variable Declaration
  @Input() notified: Subject<boolean>;
  @Input() tabName: string;
  @Input() factoryObj: TabFactory;
  @Input() parentForm: string;
  @Output() onSaveSubmitClick = new EventEmitter<any>();

  numberOfDayList = NumberOfDayList;
  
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
    this.prePopulateFields('departureServicesGrossedUp', 'departureServicesPaidBy', 'showCoreFlexField');

    if (this.formObj.controls.showCoreFlexField.value) {
      this.setFormValidator('departureServicesCoreOrFlexBenefit', Validators.required);
    } else {
      this.setFormValidator('departureServicesCoreOrFlexBenefit', null);
    }

    // This line will get the Tab Code from the factory and push it in form object
    if(this.factoryObj)
      this.formObj.get('differType').patchValue(this.factoryObj.getTabValue(this.tabName));

    //Set Tab Data
    if(this.factoryObj)
      this.setTabFormData(this.formObj, this.parentForm, 'departureServicesList', this.factoryObj.getTabValue(this.tabName));
    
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
      noOfDays: [, Validators.required],
      noOfDaysOther: [],
      departureServicesGrossedUp: [,Validators.required],
      departureServicesPaidBy: [,Validators.required],
      departureServicesPaidByOther: [],
      departureServicesCoreOrFlexBenefit: [],
      departureServicesComment: [''],
      benefitNotAuthorized: []
    });
  }

  noOfDaysOther_onChange() {
    if (this.formObj.controls.noOfDays.value == 'OTHER') {
      this.setFormValidator('noOfDaysOther', Validators.required);
    } else {
      this.setFormValidator('noOfDaysOther', null);
    }
  }

  departureServicesPaidByOther_onChange() {
    if (this.formObj.controls.departureServicesPaidBy.value == 'OTHER') {
      this.setFormValidator('departureServicesPaidByOther', Validators.required);
    } else {
      this.setFormValidator('departureServicesPaidByOther', null);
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
