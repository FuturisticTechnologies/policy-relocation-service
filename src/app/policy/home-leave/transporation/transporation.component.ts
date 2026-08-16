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

import { FinalMove_TransportationTypeList, FrequencyTypeList, AccompayingFamilyMemberList } from '@app/policy/data';
import { HomeLeaveService } from '../home-leave.service';

/*

* Description: This component is used for saving Home Leave Transportaion

* Author: Vinit

* Date: Feb 26, 2021

*/

@Component({
  selector: 'app-transporation',
  templateUrl: './transporation.component.html',
  styleUrls: ['./transporation.component.scss']
})
export class TransporationComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

   // Variable Declaration
   @Input() notified: Subject<boolean>;
   @Input() tabName: string;
   @Input() factoryObj: TabFactory;
   @Input() parentForm: string;
   @Output() onSaveSubmitClick = new EventEmitter<any>();

   policyInfo: any;
   tracingSet: string;
   hlId: number;
   
   transportationTypeList = FinalMove_TransportationTypeList;
   accompayingFamilyMemberList = AccompayingFamilyMemberList;
   frequencyTypeList = FrequencyTypeList;   

   // Subscription
   policyDataSub$: Subscription;
   routeFee$: Subscription;

   employeeType: string;   // CURREMP|NEWHIRE|BOTHEQUL|BOTHDIFF
   homeOwnerType: string;  // HOMEOWNR|RENTER|BOTHEQUL|BOTHDIFF  
   
  // Constructor
  constructor(
   public router: Router,
     public fb: FormBuilder,
     public policyService: PolicyService,
     public commonService: CommonService,
     public navigationService: NavigationService,
     private homeLeaveService: HomeLeaveService,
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
    if(this.factoryObj) {
      this.getRouteParams();
      if(this.hlId > 0) {
        this.homeLeaveService.getHomeLeave(this.benefitId,this.hlId).subscribe(response => {
          let feeCodeList = response.data.homeLeaveTransportationList;
          feeCodeList.forEach(element => { 
            if(element.homeLeaveTransportTypeList) {
              let feeArr = [];
              element.homeLeaveTransportTypeList.map(value => { feeArr.push(value.transportationTypeCode);  });
              element.homeLeaveTransportTypeList = feeArr;
            }
          });
          this.setTabFormData(this.formObj, response.data, 'homeLeaveTransportationList', this.factoryObj.getTabValue(this.tabName));
        });
      }  
    }
    
    this.getPolicyInfo();
    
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
      this.hlId = parseInt(params['sbid']) | 0;
    });
  }

   // This method is used to create Reactive Form.
   createMainForm() {
    this.formObj = this.fb.group( {
      homeLeaveTransportationId: [],
      showCoreFlexField: [],
      differTypeCode: [this.tabName],      
      transferTrip: [],
      assignmentTrip: [],
      assignmentFreqOfTripCode: [],
      assignmentFreqOfTripOther: [''],
      homeLeaveTransportTypeList: [],
      economyMinMileage: [],
      businessMinMileage: [],
      grossedUpInd: ['', Validators.required],
      feeCode: [''],
      paidByCode: ['', Validators.required],
      paidByOther: [],
      benefitComment: [''],
      accompanyingFamilyMemberCode: [],
      benefitAuthorizedInd: [true]
    });
  }

  getPolicyInfo() {
    this.policyDataSub$ = this.policyService.getPolicyInfo().subscribe(data => {     
      
      if (data && data.generalInfo) {
        this.policyInfo = data;
        this.tracingSet = this.policyInfo.generalInfo.tracingSet;

        this.employeeType = data.generalInfo.employeeType;
        this.homeOwnerType = data.generalInfo.homeOwnerType;
      }
    });
  }

  benefitNotAuthorized_onChange() {
    if(!this.formObj.controls.benefitNotAuthorized.value) {
      this.removeDynamicFormValidation(); 
    } else {
      this.setDynamicFormValidation();
    }
  }

  transportationPaidByOther_onChange() {
    if (this.formObj.controls.paidByCode.value == 'OTHER') {
      this.setFormValidator('paidByOther', Validators.required);
    } else {
      this.setFormValidator('paidByOther', null);
    }
  }

  ngOnDestroy(): void {
    super.ngOnDestroy();

    if(this.policyDataSub$)
      this.policyDataSub$.unsubscribe();

    if(this.routeFee$)
      this.routeFee$.unsubscribe();
  }
}
