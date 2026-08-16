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

import { TransportationTypeList, FrequencyTypeList, AccompayingFamilyMemberList } from '@app/policy/data';
import { HouseHuntingTripService } from '../house-hunting-trip.service';

/*

* Description: This component is used for saving House Hunting Trip Transportaion

* Author: Vinit

* Date: March 4, 2021

*/

@Component({
  selector: 'app-trip-transportation',
  templateUrl: './trip-transportation.component.html',
  styleUrls: ['./trip-transportation.component.css']
})
export class TripTransportationComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

  // Variable Declaration
  @Input() notified: Subject<boolean>;
  @Input() tabName: string;
  @Input() factoryObj: TabFactory;
  @Input() parentForm: string;
  @Output() onSaveSubmitClick = new EventEmitter<any>();
  routeFee$: Subscription;
  hhId: number;

  transportationTypeList = TransportationTypeList;
  accompayingFamilyMemberList = AccompayingFamilyMemberList;
  
 // Constructor
 constructor(
  public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private houseHuntingTripService: HouseHuntingTripService,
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
    if(this.hhId > 0) {
      this.houseHuntingTripService.getHouseHunting(this.benefitId,this.hhId).subscribe(response => {
        let feeCodeList = response.data.houseHuntingTripTransportationList;
        feeCodeList.forEach(element => { 
          if(element.houseHuntingTripTransportTypeList) {
            let feeArr = [];
            element.houseHuntingTripTransportTypeList.map(value => { feeArr.push(value.transportationTypeCode);  });
            element.houseHuntingTripTransportTypeList = feeArr;
          }
        });
        this.setTabFormData(this.formObj, response.data, 'houseHuntingTripTransportationList', this.factoryObj.getTabValue(this.tabName));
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
    this.hhId = parseInt(params['sbid']) | 0;
  });
}

  // This method is used to create Reactive Form.
  createMainForm() {
    this.formObj = this.fb.group( {
      houseHuntingTripTransportationId: [],
      showCoreFlexField: [],
      differTypeCode: [this.tabName],      
      numOfTrip: [],
      houseHuntingTripTransportTypeList: [],
      minMileageEconomy: [],
      minMileageBusiness: [],
      accompanyingFamilyMemberCode: [],
      grossedUpInd: ['', Validators.required],
      feeCode: [''],
      paidByCode: ['', Validators.required],
      paidByOther: [],
      benefitComment: [''],
      benefitAuthorizedInd: [true]
    });

 }

 tripTransportPaidByOther_onChange() {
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
