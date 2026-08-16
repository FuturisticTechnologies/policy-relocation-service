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

* Description: This component is used for saving Language Training

* Author: Adesh

* Date: Feb 11, 2021

*/

@Component({
  selector: 'app-payroll-instructions',
  templateUrl: './payroll-instructions.component.html',
  styleUrls: ['./payroll-instructions.component.scss']
})
export class PayrollInstructionsComponent extends BaseComponent implements OnInit, OnDestroy {

    // Variable Declaration
    @Input() notified: Subject<boolean>;
    @Input() tabName: string;
    @Input() parentForm: string;
    @Input() factoryObj: TabFactory;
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

      // This line will get the Tab Code from the factory and push it in form object
      if(this.factoryObj)
        this.formObj.get('differType').patchValue(this.factoryObj.getTabValue(this.tabName));  

      //Set Tab Data
      if(this.factoryObj)
        this.setTabFormData(this.formObj, this.parentForm, 'payrollInstructionsList', this.factoryObj.getTabValue(this.tabName));
      
      if (this.notified) {
        this.notified.subscribe(v => {        
          this.isNext = true;
          this.benefitNotAuthorized_onChange();
          
          if(this.formObj.valid)
            this.onSaveSubmitClick.emit(this.formObj.value);
          //else if(this.formObj.invalid)
            //this.commonService.errorAlert(CommonConstants.Message.RequiredMissing);
        });
      }   
    }

    // This method is used to create Reactive Form.
  createMainForm() {
    this.formObj = this.fb.group( {
      differType: [this.tabName],      
      payrollComment: [],
      benefitNotAuthorized: []
    });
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
