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
import { TransportationTypeList, AccompayingFamilyMemberList } from '@app/policy/data';
import { PreAcceptanceService } from '../pre-acceptance.service';

/*

* Description: This component is used for saving Pre Acceptance Trip Transportation

* Author: Vinit

* Date: March 20, 2021

*/

@Component({
  selector: 'app-pre-trip-transportation',
  templateUrl: './pre-trip-transportation.component.html',
  styleUrls: ['./pre-trip-transportation.component.css']
})
export class PreTripTransportationComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

  // Variable Declaration
  @Input() notified: Subject<boolean>;
  @Input() tabName: string;
  @Input() moduleType : string;
  @Input() factoryObj: TabFactory;
  @Input() parentForm: string;
  @Input() policyType: string;
  @Output() onSaveSubmitClick = new EventEmitter<any>();
  paId: number;
  routeFee$: Subscription;

  transportationType2List = TransportationTypeList;
  accompayingFamilyMemberList = AccompayingFamilyMemberList;
  
 // Constructor
 constructor(
  public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private preAcceptanceService: PreAcceptanceService,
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

    // Excess Baggage Fees is only shown in the template for CoreFlex policies
    // (*ngIf="moduleType == 'coreflex'"), but its required validator was never
    // conditionally cleared for standard policies — leaving the form
    // permanently invalid for a field the user is never shown. Mirrors the
    // feeCode handling above.
    if (this.moduleType === 'coreflex') {
      this.setFormValidator('excessBaggageFeesInd', Validators.required);
    } else {
      this.setFormValidator('excessBaggageFeesInd', null);
    }

    // This line will get the Tab Code from the factory and push it in form object
    if(this.factoryObj)
      this.formObj.get('differTypeCode').patchValue(this.factoryObj.getTabValue(this.tabName));  
    
    //Set Tab Data
    if(this.factoryObj && this.parentForm && this.parentForm['preAcceptanceTransportationList']) {
          let feeCodeList = this.parentForm['preAcceptanceTransportationList'];
          feeCodeList.forEach(element => { 
            if(element.preAcceptanceTransportTypeList) {
              let feeArr = [];
              element.preAcceptanceTransportTypeList.map(value => { feeArr.push(value.transportationTypeCode);  });
              element.preAcceptanceTransportTypeList = feeArr;
            }
          });
          this.setTabFormData(this.formObj, this.parentForm, 'preAcceptanceTransportationList', this.factoryObj.getTabValue(this.tabName));  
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

  // This method is used to create Reactive Form.
  createMainForm() {
    this.formObj = this.fb.group( {
      preAcceptanceTransportationId: [],
      showCoreFlexField: [],
      differTypeCode: [this.tabName],      
      numOfTrips: [, Validators.required],
      preAcceptanceTransportTypeList: [, Validators.required],
      transportationTypeOther: [],
      minMileageEconomy: [],
      minMileageBusiness: [],
      accompanyingFamilyMemberCode: [],
      grossedUpInd: [, Validators.required],
      paidByCode: [, Validators.required],
      paidByOther: [],
      feeCode: [],
      benefitComment: [],
      benefitAuthorizedInd: [true],
      excessBaggageFeesInd: [, Validators.required],
      maxAmountPerPerson: []
   
    });
  
  }

  transportationTypeOther_onChange() {
    if (this.formObj.controls.preAcceptanceTransportTypeList.value == 'OTHER') {
      this.setFormValidator('transportationTypeOther', Validators.required);
    } else {
      this.setFormValidator('transportationTypeOther', null);
    }
  }

  paidByOther_onChange() {
    if (this.formObj.controls.paidByCode.value == 'OTHER') {
      this.setFormValidator('paidByOther', Validators.required);
    } else {
      this.setFormValidator('paidByOther', null);
    }
  }

  excessBaggage_onChange() {
    if (this.formObj.controls.excessBaggageFeesInd.value) {
      this.setFormValidator('maxAmountPerPerson', Validators.required);
    } else {
      this.setFormValidator('maxAmountPerPerson', null);
      this.formObj.get('maxAmountPerPerson').patchValue(null);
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
