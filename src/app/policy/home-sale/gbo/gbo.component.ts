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
import { ListingCapRequirementList } from '@app/policy/data';
import { HomeSaleComplianceList, IndicateMandatoryList, MaxBmaVarianceList } from '@app/policy/data';

@Component({
  selector: 'app-gbo',
  templateUrl: './gbo.component.html',
  styleUrls: ['./gbo.component.css']
})
export class GboComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

  // Variable Declaration
  @Input() notified: Subject<boolean>;
  @Input() tabName: string;
  @Input() parentForm: string;
  @Input() factoryObj: TabFactory;
  @Output() onSaveSubmitClick = new EventEmitter<any>();

  listingCapRequirementList = ListingCapRequirementList;
  homeSaleComplianceList = HomeSaleComplianceList;
  indicateMandatoryList = IndicateMandatoryList;
  maxBmaVarianceList = MaxBmaVarianceList;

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
   this.prePopulateFields('gboGrossedUp', 'gboPaidBy', 'showCoreFlexField');

   if (this.formObj.controls.showCoreFlexField.value) {
    this.setFormValidator('gboCoreOrFlexBenefit', Validators.required);
  } else {
    this.setFormValidator('gboCoreOrFlexBenefit', null);
  }

   // This line will get the Tab Code from the factory and push it in form object
   if(this.factoryObj)
     this.formObj.get('differType').patchValue(this.factoryObj.getTabValue(this.tabName));  

  //Set Tab Data
  if(this.factoryObj)
    this.setTabFormData(this.formObj, this.parentForm, 'gboList', this.factoryObj.getTabValue(this.tabName));
   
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
     gboHomeSaleCompliance: [],
     gboAreRelocationInspectionsCompleted: [],
     gboMandatoryMarketingPeriod: [],
     gboListingCapRequirements: [],
     gboCommissionCap: [],
     gboMaxBMAVariance: [],
     gboMaxAppraisalVariance: [],
     gboGrossedUp: ['', Validators.required],
     gboCoreOrFlexBenefit: [''],
     gboPaidBy: ['', Validators.required],
     gboPaidByOther: [],
     gboComment: [''],
     gboListingCapRequirementsOther: [''],
     mandatoryInspections: [],
     gboMaxBMAVarianceOther: [],
     benefitNotAuthorized: []
   });
 }

 gboPaidByOther_onChange() {
  if (this.formObj.controls.gboPaidBy.value == 'OTHER') {
    this.setFormValidator('gboPaidByOther', Validators.required);
  } else {
    this.setFormValidator('gboPaidByOther', null);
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
