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

import { TransportationType2List } from '@app/policy/data';

/*

* Description: This component is used for saving Language Training

* Author: Adesh

* Date: Feb 11, 2021

*/

@Component({
  selector: 'app-temporary-living-transportation',
  templateUrl: './temporary-living-transportation.component.html',
  styleUrls: ['./temporary-living-transportation.component.scss']
})
export class TemporaryLivingTransportationComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

  // Variable Declaration
  @Input() notified: Subject<boolean>;
  @Input() tabName: string;
  @Input() factoryObj: TabFactory;
  @Input() parentForm: string;
  @Output() onSaveSubmitClick = new EventEmitter<any>();

  transportationType = TransportationType2List;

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
    this.prePopulateFields('transportationGrossedUp', 'transportationPaidBy', 'showCoreFlexField');

    if (this.formObj.controls.showCoreFlexField.value) {
      this.setFormValidator('transportationCoreOrFlexBenefit', Validators.required);
    } else {
      this.setFormValidator('transportationCoreOrFlexBenefit', null);
    }

    // This line will get the Tab Code from the factory and push it in form object
    if(this.factoryObj)
      this.formObj.get('differType').patchValue(this.factoryObj.getTabValue(this.tabName));  
    
    //Set Tab Data
    if(this.factoryObj)
      this.setTabFormData(this.formObj, this.parentForm, 'tempLivingTranportationList', this.factoryObj.getTabValue(this.tabName));
    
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
      this.formObj = this.fb.group( {
        showCoreFlexField: [],
        differType: [this.tabName], 
        transportationNoOfDays: [, Validators.required],
        transportationType: [, Validators.required],
        transportationTypeOther: [],
        transportationGrossedUp: [, Validators.required],
        transportationPaidBy: [, Validators.required],
        transportationPaidByOther: [],
        transportationCoreOrFlexBenefit: [],
        transportationComment: [],
        benefitNotAuthorized: []
      });
    }

    transportationPaidByOther_onChange() {
      if (this.formObj.controls.transportationPaidBy.value == 'OTHER') {
        this.setFormValidator('transportationPaidByOther', Validators.required);
      } else {
        this.setFormValidator('transportationPaidByOther', null);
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
