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

/*

* Description: This component is used for saving Final Move Transportation

* Author: Vinit

* Date: March 2, 2021

*/

import { TransportationTypeList, AccompayingFamilyMemberList, FinalMove_TransportationTypeList } from '@app/policy/data';
import { FinalMoveService } from '../final-move.service';

@Component({
  selector: 'app-final-transportation',
  templateUrl: './final-transportation.component.html',
  styleUrls: ['./final-transportation.component.css']
})
export class FinalTransportationComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

  // Variable Declaration
  @Input() notified: Subject<boolean>;
  @Input() tabName: string;
  @Input() factoryObj: TabFactory;
  @Input() parentForm: string;
  @Input() ModuleType: string;
  @Output() onSaveSubmitClick = new EventEmitter<any>();

  transportationTypeList = FinalMove_TransportationTypeList;
  accompayingFamilyMemberList = AccompayingFamilyMemberList;

  routeFee$: Subscription;
  fmId: number;

  // Constructor
  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private finalMoveService: FinalMoveService,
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
    if (this.factoryObj)
      this.formObj.get('differTypeCode').patchValue(this.factoryObj.getTabValue(this.tabName));

    //Set Tab Data
    if (this.factoryObj && this.parentForm && this.parentForm['finalMoveTransportationList']) {
      let feeCodeList = this.parentForm['finalMoveTransportationList'];
      feeCodeList.forEach(element => {
        if (element.finalMoveTransportTypeList) {
          let feeArr = [];
          element.finalMoveTransportTypeList.map(value => { feeArr.push(value.transportationTypeCode); });
          element.finalMoveTransportTypeList = feeArr;
        }
      });
      this.setTabFormData(this.formObj, this.parentForm, 'finalMoveTransportationList', this.factoryObj.getTabValue(this.tabName));
    }


    if (this.notified) {
      this.notified.subscribe(v => {
        this.isNext = true;
        this.benefitNotAuthorized_onChange();

        this.factoryObj.formValid = this.formObj.valid;

        if (this.formObj.valid)
          this.onSaveSubmitClick.emit(this.formObj.value);
        else if (this.formObj.invalid) {
          //this.commonService.errorAlert(CommonConstants.Message.RequiredMissing); 
          this.factoryObj.setInvalidTabs(this.tabName, this.formObj);
        }
      });
    }
  }


  // This method is used to create Reactive Form.
  createMainForm() {
    this.formObj = this.fb.group({
      finalMoveTransportationId:[],
      showCoreFlexField: [],
      differTypeCode: [this.tabName],
      finalMoveTransportTypeList: [, Validators.required],
      grossedUpInd: [, Validators.required],
      feeCode: [],
      paidByCode: ['', Validators.required],
      paidByOther: [],
      benefitComment: [],
      minMileageEconomy: [],
      minHrsBusinsAtrvl:[],
      minMileageBusiness: [],
      accompanyingFamilyMemberCode: [],
      benefitAuthorizedInd: [true],
      excessBaggageFeesInd: [false],
      maxAmountPerPerson: []
    });
    // this.formObj = this.fb.group( {
    //   showCoreFlexField: [],
    //   differType: [this.tabName],      
    //   transportationMileage: [],
    //   transportationType: [, Validators.required],
    //   transportationGrossup: ['', Validators.required],
    //   transportationCoreFlexBenefit: [],
    //   transportationPaidBy: ['', Validators.required],
    //   transportationPaidByOther: [],
    //   transportationComment: [],
    //   transportationTypeOther: [],
    //   minMileageEconomy: [],
    //   minMileageBusiness: [],
    //   accompanyingFamilyMember: [],
    //   benefitNotAuthorized: []
    // });
  }

  finalTransportationPaidByOther_onChange() {
    if (this.formObj.controls.paidByCode.value == 'OTHER') {
      this.setFormValidator('paidByOther', Validators.required);
    } else {
      this.setFormValidator('paidByOther', null);
    }
  }

  benefitNotAuthorized_onChange() {
    if (!this.formObj.controls.benefitAuthorizedInd.value) {
      this.removeDynamicFormValidation();
    } else {
      this.setDynamicFormValidation();
    }
  }

  ngOnDestroy(): void {
    super.ngOnDestroy();

    if (this.routeFee$)
      this.routeFee$.unsubscribe();
  }

}
