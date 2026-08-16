import { Component, OnInit, OnDestroy, Input, EventEmitter, Output } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';


// Service Import
import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';

import { TabFactory } from '@app/policy/classes';
import { CommonConstants } from '@app/core/commonConstants/constants';
import { Subject, Subscription } from 'rxjs';

import { BaseComponent } from '@app/policy/base/base.component';
import { CurrencyTypeList } from '@app/policy/data';
import { UsRentalService } from '../us-rental.service';

/*

* Description: This component is used for saving Finder's Fee

* Author: Vinit

* Date: March 10, 2021

*/

@Component({
  selector: 'app-finder-fee',
  templateUrl: './finder-fee.component.html',
  styleUrls: ['./finder-fee.component.css']
})
export class FinderFeeComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

  // Variable Declaration
  @Input() notified: Subject<boolean>;
  @Input() tabName: string;
  @Input() factoryObj: TabFactory;
  @Input() parentForm: string;
  @Output() onSaveSubmitClick = new EventEmitter<any>();

  currencyTypeList = CurrencyTypeList;  
  usRentalId: number;
  usRentalDataSub$: Subscription;
  routeFee$: Subscription;
 // Constructor
 constructor(
  public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private activateRoute: ActivatedRoute,
    private usRentalService:UsRentalService, ) { 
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
    this.getRouteParams();
    if(this.usRentalId) {
      this.usRentalDataSub$ = this.usRentalService.getUsRental(this.benefitId,this.usRentalId).subscribe(response => {
        this.setTabFormData(this.formObj, response.data, 'usRentalAssistanceFeeList', this.factoryObj.getTabValue(this.tabName));
      })
    }
     
    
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
  // createMainForm() {
  //   this.formObj = this.fb.group( {
  //     showCoreFlexField: [],
  //     differType: [this.tabName],
  //     findersFeeMaxAmount: [],
  //     findersFeeCurrency: [],      
  //     findersFeeGrossedUp: [, Validators.required],
  //     findersFeePaidBy	: [, Validators.required],
  //     findersFeePaidByOther: [],
  //     findersFeeComment: [],
  //     findersFeeCoreOrFlexBenefit: [],
  //     benefitNotAuthorized: []
  //   });
  // }
  // This method is used to create Reactive Form.
  createMainForm() {
    this.formObj = this.fb.group( {
      showCoreFlexField: [],
      differTypeCode: [this.tabName],
      maxAmount: [],
      currencyCode: [],      
      grossedUpInd: [, Validators.required],
      paidByCode	: [, Validators.required],
      paidByOther: [],
      benefitComment: [],
      feeCode: [],
      benefitAuthorizedInd: [true],
      usRentalAssistanceFeeId:[]
    });
  }

  findersFeePaidBy_onChange() {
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

  getRouteParams() {
    this.routeFee$ = this.activateRoute.queryParams.subscribe(params => {
      this.companyId = parseInt(params['id']) | 0;
      this.benefitId = parseInt(params['bid']) | 0;
      this.usRentalId = parseInt(params['sbid']) | 0;
    });
  }
  ngOnDestroy(): void {
    super.ngOnDestroy();
    
    if(this.usRentalDataSub$)
    this.usRentalDataSub$.unsubscribe();

    if(this.routeFee$)
    this.routeFee$.unsubscribe();


  }

}
