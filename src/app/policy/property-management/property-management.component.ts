import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';

import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';

import { TabFactory } from '@app/policy/classes';
import { Subject, Subscription } from 'rxjs';
import { CommonConstants } from '@app/core/commonConstants/constants';

import { BaseComponent } from '@app/policy/base/base.component';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import Swal from "sweetalert2";

@Component({
  selector: 'app-property-management',
  templateUrl: './property-management.component.html',
  styleUrls: ['./property-management.component.css']
})
export class PropertyManagementComponent extends BaseComponent implements OnInit, OnDestroy {

  // Variable Declaration
  policyInfo: any;
  requestObj = {};
  chkEnum = CommonConstants.CHKBoxType;
  actionType = CommonConstants.ActionType;
  parentForm = 'propertyManagement';

  employeeType: string;   // CURREMP|NEWHIRE|BOTHEQUL|BOTHDIFF
  homeOwnerType: string;  // HOMEOWNR|RENTER|BOTHEQUL|BOTHDIFF

  // Tabs List
  employeeTabs = [];  

  // Classes
  ltEmployeeObj: TabFactory;  

  // Pass data to child components
  notify: Subject<boolean> = new Subject();

  // Subscription
  policyDataSub$: Subscription;
  saveData$: Subscription;
  get$: Subscription;
  data$: Subscription;

  // Tab Data List
  propertyManagementList = [];
  
  // Constructor
   // Constructor
   constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private ngxService: NgxUiLoaderService) {
      super(router, fb, policyService, navigationService);

      this.ltEmployeeObj = new TabFactory();   
      this.ltEmployeeObj.param.isBenefitChecked = true;     
    }

    ngOnInit(): void {
      this.createMainForm();
      this.getPolicyInfo();

      let e = {
        target:  { checked : true}
      };

      this.employeeTabs = this.checkBoxes_onChange(e, this.chkEnum.ChkBenefit, this.ltEmployeeObj);
    }

    getPolicyInfo() {
      this.policyDataSub$ = this.policyService.getPolicyInfo().subscribe(data => {     
        
        if (data && data.generalInfo) {
          this.policyInfo = data;
          this.employeeType = data.generalInfo.employeeType;
          this.homeOwnerType = data.generalInfo.homeOwnerType;
          this.companyId = data.generalInfo.corporationPolicyId;

          super.setParentFormData(this.parentForm); 
          this.setFormData();
        }
      });
    }
  

  // This method is used to create Reactive Form.
  createMainForm() {
    this.formObj = this.fb.group( {
      employeeTypeInd: [],
      homeownerTypeInd: [],
      propertyManagementList: [, Validators.required]
    });
  }

  // Property Management Employee Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  empCheckBoxes_onChange(e, btnId) {
    this.ltEmployeeObj.param.isBenefitChecked = true;
    this.employeeTabs = this.checkBoxes_onChange(e, btnId, this.ltEmployeeObj);

    // Set the Required Field Validation on Benefit checkbox event
    if(btnId === this.chkEnum.ChkBenefit && e.target.checked){      
      this.setFormValidator('propertyManagementList', Validators.required);
    } else if(btnId === this.chkEnum.ChkBenefit && !e.target.checked) {      
      this.setFormValidator('propertyManagementList', null);
    }
  }

  save(actionType) {
    
    this.propertyManagementList = [];  
    
    this.resetValidation(this.ltEmployeeObj);  // Reset All Validation 

    this.notify.next(true);    
    
    this.saveData(actionType);
  }

  saveData(actionType) {
    
    this.formObj.get('propertyManagementList').patchValue(this.propertyManagementList);  
    
    this.policyInfo = super.setPolicyStatus(this.policyInfo);

    // Validate All Tabs data (April 12)
    let isFormValid = this.isFormValid(this.formObj, this.ltEmployeeObj);
    if(!isFormValid) {
      this.commonService.errorAlert(CommonConstants.Message.RequiredMissing);
      return false; 
    }

    // Check whether entire form is empty or not. If empty then set null in request object so that empty icon can be set in Menu option.
    let isFormEmpty = this.isFormEmpty(this.formObj);

    if(isFormEmpty && (actionType === this.actionType.Next || actionType === this.actionType.Submit)) {
      this.commonService.errorAlert(CommonConstants.Message.EmptyData);
      return false;
    }    

    const requestObj = {
      ...this.policyInfo,
      'propertyManagement': isFormEmpty ? null : this.formObj.value
    }

    // This method will be called on Submit button to check whether benefits are filled up or not.
    if(actionType === this.actionType.Submit && !this.isFormReadyToSubmit(requestObj)) {
      this.commonService.errorAlert(CommonConstants.Message.NotReady);
      return false;
    }

    this.ngxService.start();
    this.saveData$ = this.policyService.savePolicy(requestObj).subscribe(response => {
      if(actionType === this.actionType.Save || actionType === this.actionType.Next) {
        this.getPolicyData(actionType);
      } else if(actionType === this.actionType.Submit) { 
         this.ngxService.stop();
         this.commonService.successAlert(CommonConstants.Message.DataSaved); 
         this.router.navigate(['/viewPolicy']);
      }
    });
  }

   // Get data from child component using Emit event
   getEmployeeFormData(formData) {    
    this.propertyManagementList.push(formData);
  }

   // Get Data from Service Endpoint
   getPolicyData(actionType) {
    this.get$ = this.policyService.getPolicy(this.companyId, this.benefitId).subscribe(response => {     
      this.ngxService.stop();
      if (actionType == this.actionType.Save) {
        this.policyService.setPolicyInfo(response);
        this.getPolicyInfo();
        this.commonService.successAlert(CommonConstants.Message.SavedSuccess);
      }
      else if(actionType == this.actionType.Next) {
        this.policyService.setPolicyInfo(response);
        super.next();
      }

      this.setFormData();
    });
  }

  back() {
    //this.router.navigateByUrl(`/policy/edit/policybenefits?id=${this.companyId}`);
    super.back();
  }

  setFormData() {
    this.data$ = this.policyService.getPolicyInfo().subscribe(obj=> {      
      //Employee Benefits
      this.ltEmployeeObj.param = this.ltEmployeeObj
                                .setBenefitCheckboxes(obj[this.parentForm], '', 'employeeTypeInd', 'homeownerTypeInd').param;

      
      this.ltEmployeeObj.param.isBenefitChecked = true; 
      this.employeeTabs = this.ltEmployeeObj.perform(this.ltEmployeeObj.param);
      
    });
  }

  exit() {    
    Swal.fire(this.commonService.confirmAlert(CommonConstants.Message.ExitMsg, "Policy Benefit App")).then((result) => {
      if (result.value) {
        this.router.navigate(['/viewPolicy']);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.policyDataSub$)
      this.policyDataSub$.unsubscribe();
    
    if(this.get$)
      this.get$.unsubscribe();

    if(this.saveData$)
      this.saveData$.unsubscribe();

    if(this.data$)
      this.data$.unsubscribe();
  }
}
