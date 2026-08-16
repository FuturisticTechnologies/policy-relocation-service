import { Component, OnInit, OnDestroy, Input, EventEmitter, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';

import { VisaRelatedExpenseList } from '@app/policy/data';

// Service Import
import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';

import { TabFactory } from '@app/policy/classes';
import { CommonConstants } from '@app/core/commonConstants/constants';
import { Subject, Subscription } from 'rxjs';

import { BaseComponent } from '@app/policy/base/base.component';

// Data Import
import { DurationList } from '@app/policy/data';
import { DuplicateHousingService } from '@app/policy/duplicate-housing/duplicate-housing.service';

@Component({
  selector: 'app-duplicate-housing-child',
  templateUrl: './duplicate-housing-child.component.html',
  styleUrls: ['./duplicate-housing-child.component.scss']
})
export class DuplicateHousingChildComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

  // Variable Declaration
  @Input() notified: Subject<boolean>;
  @Input() tabName: string;
  @Input() factoryObj: TabFactory;
  @Input() parentForm: string;
  @Output() onSaveSubmitClick = new EventEmitter<any>();
  routeFee$: Subscription;
  dupId: number;

  durationList = DurationList;

    // Constructor
 constructor(
  public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private duplicateHousingService: DuplicateHousingService,
    private activateRoute: ActivatedRoute ) { 
    super(router, fb, policyService, navigationService);
  }

  ngOnInit(): void {
    this.createMainForm(); 
    this.prePopulateFields('grossedUpCode', 'paidByCode', 'showCoreFlexField');

    if (this.formObj.controls.showCoreFlexField.value) {
      this.setFormValidator('feeCode', Validators.required);
     } else {
      this.setFormValidator('feeCode', null);
     }

    // This line will get the Tab Code from the factory and push it in form object
    if(this.factoryObj)
      this.formObj.get('differTypeCode').patchValue(this.factoryObj.getTabValue(this.tabName));  

    //Set Tab Data
    if(this.factoryObj) {
      this.getRouteParams();
      if(this.dupId) {
        this.duplicateHousingService.getDuplicateHousing(this.benefitId,this.dupId).subscribe(response => {
          this.setTabFormData(this.formObj, response.data, 'duplicateHousingSubList', this.factoryObj.getTabValue(this.tabName));
        });
      }  
    }
        
    if (this.notified) {
      this.notified.subscribe(v => {        
        this.isNext = true;
        //this.benefitNotAuthorized_onChange();
        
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

  getRouteParams() {
    this.routeFee$ = this.activateRoute.queryParams.subscribe(params => {
      this.companyId = parseInt(params['id']) | 0;
      this.benefitId = parseInt(params['bid']) | 0;
      this.dupId = parseInt(params['sbid']) | 0;
    });
  }

// This method is used to create Reactive Form.
createMainForm() {
  this.formObj = this.fb.group( {
    dupHousingSubBenefitId: [],
    showCoreFlexField: [],
    differTypeCode: [this.tabName],
    durationCode: [, Validators.required],
    grossedUpCode: [, Validators.required],
    feeCode: [],
    paidByCode: [, Validators.required],
    paidByOther: [],
    benefitComment: [],
    durationOther: [],
    benefitAuthorizedInd: [true]   
  });
}

paidByOther_onChange() {
  if (this.formObj.controls.paidBy.value == 'OTHER') {
    this.setFormValidator('paidByOther', Validators.required);
  } else {
    this.setFormValidator('paidByOther', null);
  }
}

benefitNotAuthorized_onChange() {
  if(!this.formObj.controls.benefitNotAuthorized.value) {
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
