import { Component, OnInit, OnDestroy, Input, Output, EventEmitter } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';

// Service Import
import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';

import { CommonConstants } from '@app/core/commonConstants/constants';
import { Subject } from 'rxjs';


import { BaseComponent } from '@app/policy/base/base.component';
import { CulturalTraining_NoOfDaysList } from '@app/policy/data';
import { TabFactory } from '@app/policy/classes';
import { CulturalTrainingService } from '../cultural-training.service';

/*

* Description: This component is used for saving Cultral Training

* Author: Vinit

* Date: Feb 22, 2021

*/

@Component({
  selector: 'app-cultural-family',
  templateUrl: './cultural-family.component.html',
  styleUrls: ['./cultural-family.component.css']
})
export class CulturalFamilyComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

  @Input() notified: Subject<boolean>;
  @Input() tabName: string;
  @Input() factoryObj: TabFactory;
  @Input() parentForm: string;
  @Output() onSaveSubmitClick = new EventEmitter<any>();
  routeFee$: Subscription;
  ctId: number;

  noOfDaysList = CulturalTraining_NoOfDaysList;

 // Constructor
 constructor(
  public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private culturalTrainingService: CulturalTrainingService,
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
      this.setTabFormData(this.formObj, this.parentForm, 'culturalTrainingFamilyList', this.factoryObj.getTabValue(this.tabName));
    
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

  getRouteParams() {
    this.routeFee$ = this.activateRoute.queryParams.subscribe(params => {
      this.companyId = parseInt(params['id']) | 0;
      this.benefitId = parseInt(params['bid']) | 0;
      this.ctId = parseInt(params['sbid']) | 0;
    });
  }

   // This method is used to create Reactive Form.
   createMainForm() {
    this.formObj = this.fb.group( {
      culturalTrainingFamilyId: [],
      showCoreFlexField: [],
      differTypeCode: [this.tabName],      
      familyNoOfDays: [, Validators.required],
      familyNoOfDaysOther: [],
      grossedUpInd: [, Validators.required],
      paidByCode: [, Validators.required],
      paidByOther: [],
      feeCode: [],
      benefitComment: [],
      benefitAuthorizedInd: [true]     
    });
    
  }

  familyPaidByOther_onChange() {
    if (this.formObj.controls.paidByCode.value == 'OTHER') {
      this.setFormValidator('paidByOther', Validators.required);
    } else {
      this.setFormValidator('paidByOther', null);
    }
  }

  noOfDays_onChange() {   
    if (this.formObj.controls.familyNoOfDays.value == 'OTHER') {
      this.setFormValidator('familyNoOfDaysOther', Validators.required);        
    } else {        
      this.setFormValidator('familyNoOfDaysOther', null);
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
