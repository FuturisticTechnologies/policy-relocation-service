import { Component, OnInit, OnDestroy, Input, EventEmitter, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';

import { VisaRelatedExpenseList, NumberOfTripsList, AccompayingFamilyMemberList } from '@app/policy/data';


// Service Import
import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';

import { TabFactory } from '@app/policy/classes';
import { CommonConstants } from '@app/core/commonConstants/constants';
import { Subject, Subscription } from 'rxjs';

import { BaseComponent } from '@app/policy/base/base.component';
import { ImmigrationService } from '../immigration.service';

/*

* Description: This component is used for  Immigration Fees

* Author: Vinit Kumar

* Date: September 21, 2021

*/

@Component({
  selector: 'app-immigration-fees',
  templateUrl: './immigration-fees.component.html',
  styleUrls: ['./immigration-fees.component.css']
})
export class ImmigrationFeesComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

   // Variable Declaration
   @Input() notified: Subject<boolean>;
   @Input() tabName: string;
   @Input() factoryObj: TabFactory;
   @Input() parentForm: string;
   @Output() onSaveSubmitClick = new EventEmitter<any>();
   routeFee$: Subscription;

   immiId: number;

   visaRelatedExpenseList = VisaRelatedExpenseList;
   numberOfTripList = NumberOfTripsList;
   accompayingFamilyMemberList = AccompayingFamilyMemberList;
   
  // Constructor
  constructor(
   public router: Router,
     public fb: FormBuilder,
     public policyService: PolicyService,
     public commonService: CommonService,
     public navigationService: NavigationService, 
     private immigrationService: ImmigrationService,
     private activateRoute: ActivatedRoute) { 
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
    if(this.factoryObj) {
      this.getRouteParams();
      if(this.immiId > 0) {
        this.immigrationService.getImmigration(this.benefitId,this.immiId).subscribe(response => {
          let feeCodeList = response.data.immigrationFeeList;
          feeCodeList.forEach(element => { 
            if(element.authorizedFeeCodeList) {
              let feeArr = [];
              element.authorizedFeeCodeList.map(value => { feeArr.push(value.authorizedFeeCode);  });
              element.authorizedFeeCodeList = feeArr;
            }
          });
          this.setTabFormData(this.formObj, response.data, 'immigrationFeeList', this.factoryObj.getTabValue(this.tabName));
        });
      }  
    }
    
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
      this.immiId = parseInt(params['sbid']) | 0;
    });
  }

    // This method is used to create Reactive Form.
    createMainForm() {
      this.formObj = this.fb.group( {
        immigrationFeesId: [],
        showCoreFlexField: [],
        differTypeCode: [this.tabName],
        authorizedFeeCodeList	: [, Validators.required],
        grossedUpInd: ['', Validators.required],
        paidByCode: ['', Validators.required],
        paidByOther: [],
        feeCode: [''],
        benefitAuthorizedInd: [true]
      });

    }

  feesAuthorizedPaidBy_onChange() {
    if (this.formObj.controls.paidByCode.value == 'OTHER') {
      this.setFormValidator('paidByOther', Validators.required);
    } else {
      this.setFormValidator('paidByOther', null);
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
