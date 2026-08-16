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
import { ContainerSizeList } from '@app/policy/data';

/*

* Description: This component is used for saving Home Leave Lodging

* Author: Adesh

* Date: Mar 08, 2021

*/

@Component({
  selector: 'app-sea-shipment',
  templateUrl: './sea-shipment.component.html',
  styleUrls: ['./sea-shipment.component.scss']
})
export class SeaShipmentComponent extends BaseComponent implements OnInit, OnDestroy {

  reimbursedByOtherLabel = CommonConstants.ReimbursedByOtherLabel;
  formLabel = CommonConstants.FormLabel;

  // Variable Declaration
  @Input() notified: Subject<boolean>;
  @Input() tabName: string;
  @Input() factoryObj: TabFactory;
  @Input() parentForm: string;
  @Output() onSaveSubmitClick = new EventEmitter<any>();

  containerSizeList = ContainerSizeList; 

  // Constructor
  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService) {
    super(router, fb, policyService, navigationService);
  }

  ngOnInit(): void {
    this.createMainForm();
    this.prePopulateFields('seaGrossedUp', 'seaPaidBy', 'showCoreFlexField');

    if (this.formObj.controls.showCoreFlexField.value) {
      this.setFormValidator('seaCoreOrFlexBenefit', Validators.required);
    } else {
      this.setFormValidator('seaCoreOrFlexBenefit', null);
    }

    // This line will get the Tab Code from the factory and push it in form object
    if (this.factoryObj)
      this.formObj.get('differType').patchValue(this.factoryObj.getTabValue(this.tabName));

    //Set Tab Data
    if(this.factoryObj)
      this.setTabFormData(this.formObj, this.parentForm, 'seaShipmentList', this.factoryObj.getTabValue(this.tabName));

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
      showCoreFlexField: [],
      differType: [this.tabName],
      seaNowVolCostCapOrContLimit: [false],
      seaWeightCap: [],
      seaUnitOfWeightCap: [],
      seaVolumeCap: [],
      seaUnitOfVolumeCap: [],
      seaContainerSizeTransfereeOnly: [null],
      seaContainerSizeTransfereePartner: [null],
      seaContainerSizeTransfereeFamily: [null],
      insuranceType: [],
      insuranceTypeOther: [],
      seaNoOfDaysInTempStorage: [],
      seaGrossedUp: [],
      seaPaidBy: [],
      seaPaidByOther: [],
      seaCoreOrFlexBenefit: [],
      seaComment: [],
      benefitNotAuthorized: []
    });

  }

  seaPaidByOther_onChange() {
    if (this.formObj.controls.seaPaidBy.value == 'OTHER') {
      this.setFormValidator('seaPaidByOther', Validators.required);
    } else {
      this.setFormValidator('seaPaidByOther', null);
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
