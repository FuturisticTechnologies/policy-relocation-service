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

/*
* Description: This component is used for saving Home Leave Lodging
* Author: Adesh
* Date: Mar 08, 2021
*/

@Component({
  selector: 'app-security-child',
  templateUrl: './security-child.component.html',
  styleUrls: ['./security-child.component.scss']
})
export class SecurityChildComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;

    // Variable Declaration
    @Input() notified: Subject<boolean>;
    @Input() tabName: string;
    @Input() factoryObj: TabFactory;
    @Input() parentForm: string;
    @Output() onSaveSubmitClick = new EventEmitter<any>();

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
      this.prePopulateFields(null, 'secPaidBy', 'showCoreFlexField');

      if (this.formObj.controls.showCoreFlexField.value) {
        this.setFormValidator('secCoreOrFlex', Validators.required);
       } else {
        this.setFormValidator('secCoreOrFlex', null);
       }
  
      // This line will get the Tab Code from the factory and push it in form object
      if(this.factoryObj)
        this.formObj.get('differType').patchValue(this.factoryObj.getTabValue(this.tabName));
        
      //Set Tab Data
      if(this.factoryObj)
        this.setTabFormData(this.formObj, this.parentForm, 'secDepList', this.factoryObj.getTabValue(this.tabName));
      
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
      secPaidBy: ['', Validators.required],
      secPaidByOther: [],
      secCoreOrFlex: [],
      secComment: [],
      benefitNotAuthorized: []
    });
  }

  secPaidByOther_onChange() {
    if (this.formObj.controls.secPaidBy.value == 'OTHER') {
      this.setFormValidator('secPaidByOther', Validators.required);
    } else {
      this.setFormValidator('secPaidByOther', null);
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
