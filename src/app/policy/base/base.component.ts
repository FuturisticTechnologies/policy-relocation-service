import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AbstractControl, FormBuilder, Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';
import { Subject, Subscription } from 'rxjs';

// Service Import
import { PolicyService, NavigationService } from '@app/policy/services';

import { TabFactory } from '@app/policy/classes';
import { CommonConstants } from '@app/core/commonConstants/constants';
import { AnyARecord } from 'dns';

/*

* Description: This component is used for Base components.

* Author: Adesh

* Date: Feb 17, 2021

*/


@Component({
  selector: 'app-base',
  template: ''
})
export class BaseComponent implements OnInit {

  // Variables Declaration
  public formObj: FormGroup;

  public showNextButton = true;

  public isNext = false;

  protected chkEnum = CommonConstants.CHKBoxType;
  public companyId;  
  public benefitId;

  public isSubmit = false;

  validatorFields = [];

  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public navigationService: NavigationService,
    
  ) { }

  ngOnInit() {
    this.showNextButton = this.navigationService.showNextButton(this.router.url);
    this.isSubmit = this.navigationService.isSubmitButtonVisible(this.router.url);
  }

   // This method will be used in template file to access the form controls
   get form() {
    return this.formObj.controls;
  }

  // This general method will be used to set form control value
  setFormControlValue(formControlName: string, value: any) {
    this.formObj.get(formControlName).patchValue(value);
  }

  // This general method will return the value of the form
  getFormControlValue(formControlName: string): any {
    return this.formObj.get(formControlName).value;
  }

  next() {
    let nextRoute = this.navigationService.nextRoute(this.router.url);
    let subBenefitId = this.navigationService.getBenefitId(nextRoute);

    let corflexEnabled=  localStorage.getItem(CommonConstants.StorageKey.IsCoreFlex);
    
    if(corflexEnabled)
    {
      if(subBenefitId) {
        this.router.navigate([ '/policy/coreflex/edit/' + nextRoute], { queryParams: { id: this.companyId, bid: this.benefitId, sbid: subBenefitId} });
      } else {
        this.router.navigate(['/policy/coreflex/edit/' + nextRoute], { queryParams: { id: this.companyId, bid: this.benefitId} });
      }
    }else{
      if(subBenefitId) {
        this.router.navigate([ '/policy/edit/' + nextRoute], { queryParams: { id: this.companyId, bid: this.benefitId, sbid: subBenefitId} });
      } else {
        this.router.navigate(['/policy/edit/' + nextRoute], { queryParams: { id: this.companyId, bid: this.benefitId} });
      }
    }
    
        
  }

  back() {
    let backRoute = this.navigationService.backRoute(this.router.url);
    //let benefitId = this.navigationService.getBenefitId(backRoute);

    let corflexEnabled=  localStorage.getItem(CommonConstants.StorageKey.IsCoreFlex);
    
    if(corflexEnabled){
      this.router.navigate(['/policy/coreflex/edit/' + this.navigationService.backRoute(this.router.url)], 
      { queryParams: { id: this.companyId, bid: this.benefitId } });
    }else{
      this.router.navigate(['/policy/edit/' + this.navigationService.backRoute(this.router.url)], 
      { queryParams: { id: this.companyId, bid: this.benefitId } });
    }
  }

  showButtonLabel(): string {    
    this.isSubmit = this.navigationService.isSubmitButtonVisible(this.router.url);
    return this.navigationService.showNextOrSubmitButton(this.router.url);
  }

  save(actionType?: string) {
    // this.router.navigate(['/viewPolicy']);
  }  

  /**
   * Return Tab names for selected benefit
   * @param e 
   * @param btnId 
   * @param tabObj 
   */
  checkBoxes_onChange(e, btnId, tabObj: TabFactory): string[] {
    
    if (btnId === this.chkEnum.ChkBenefit) {
      tabObj.param.isBenefitChecked = e.target.checked;

    } else if (btnId === this.chkEnum.ChkEmpType) {
      tabObj.param.isEmployeeTypeChecked = e.target.checked ;

    } else if (btnId === this.chkEnum.ChkHomeOwner) {
      tabObj.param.isHomeOwnerChecked = e.target.checked;

    }
    return tabObj.perform(tabObj.param);
  }

  // reset checkbox param value
  resetCheckbox(...tabObjList: TabFactory[]) {
    tabObjList.forEach(obj => {
      obj.param.isBenefitChecked = false;
      obj.param.isEmployeeTypeChecked = false;
      obj.param.isHomeOwnerChecked = false;
      return obj.perform(obj.param);
    });
  }

  setFormValidator(controlName: string, validator: any) {
    if (validator)
    {
      if(Array.isArray(validator))
      this.formObj.get(controlName).setValidators([...validator]);
      else
      this.formObj.get(controlName).setValidators([validator]);
    }
  
    else if(validator == null)
      this.formObj.get(controlName).setValidators(null);
      
    this.formObj.get(controlName).updateValueAndValidity();
  }

  setFormValue(controlName: string, value: any) {
    if (value)
      this.formObj.get(controlName).setValue(value);
    else if(value == null)
      this.formObj.get(controlName).setValue(null);
      
    //this.formObj.get(controlName).updateValueAndValidity();
  }

  // Validate Main Form and All Tabs Form data (Mar 10)
  isFormValid(mainForm: FormGroup, ...tabObjList: TabFactory[]): boolean {
    let isValid = true;
    
    if(mainForm.invalid)
      isValid = false;    
    
    tabObjList.forEach(obj => {    
        
      if(!obj.isTabFormsValid())
        isValid = false;
      if(!obj.formValid)
        isValid = false;
    });    

    return isValid;
  }

  // Validate Main Form and All Tabs Form data (Mar 10)
  isChildFormValid(...tabObjList: TabFactory[]): boolean {
    let isValid = true;

    tabObjList.forEach(obj => {

      if (!obj.isTabFormsValid())
        isValid = false;
      if (!obj.formValid)
        isValid = false;
    });

    return isValid;
  }

  // Reset All Tabs Form validation (Mar 10)
  resetValidation(...tabObjList: TabFactory[]) {
    tabObjList.forEach(obj => {
      obj.resetInvalidTabs();
    });
  }

  setTabFormData(formObj: FormGroup, response: any, tabArrayName: string, tabName: string) {
    if(response) {
      let obj = response;
      

      if(obj && tabArrayName) {
        let arrObj = obj[tabArrayName];

        if(arrObj) {
          let tabData = arrObj.filter(function(o) {            
            return o.differTypeCode === tabName;
          });

          if(tabData && tabData.length > 0)
            this.formObj.patchValue(tabData[0]);
          else if(tabName == undefined || tabName == null)
            { 
              if(arrObj.length > 0)
              this.formObj.patchValue(arrObj[0]); 
          }
        }
      }
      else if(obj && !tabArrayName) {
        let arrObj = obj;

        arrObj.forEach(function (value) {
          if(!value.data["benefitTypeCode"]){
            if(value.data["benefitType"])
            {
              value.data["benefitTypeCode"]=value.data["benefitType"];
            }
          }
        }); 
        

        if(arrObj) {
          let tabData = arrObj.filter(function(o) {            
            return o.data.benefitTypeCode === tabName || o.data.benefitType === tabName;
          });

          if(tabData && tabData.length > 0)
            this.formObj.patchValue(tabData[0].data);
          else if(tabName == undefined || tabName == null)
            { 
              if(arrObj.length > 0)
              this.formObj.patchValue(arrObj[0].data); 
          }
        }
      }
    }      
  }

  // setTabFormData(formObj: FormGroup, formName: string, tabArrayName: string, tabName: string) {
  //   this.policyService.getPolicyInfo().subscribe(response => {
      
  //     if(response) {
  //       let obj = response[formName];

  //       if(obj) {
  //         let arrObj = obj[tabArrayName];

  //         if(arrObj) {
  //           let tabData = arrObj.filter(function(o) {            
  //             return o.differType === tabName;
  //           });
  
  //           if(tabData && tabData.length > 0)
  //             this.formObj.patchValue(tabData[0]);
  //           else if(tabName == undefined || tabName == null)
  //            { 
  //              if(arrObj.length > 0)
  //               this.formObj.patchValue(arrObj[0]); 
  //           }
  //         }
  //       }
  //     }      
  //   });
  // }

  prePopulateFields(grossupFieldName: string, reimByFieldName: string, showCoreFlexField: string) {
    this.policyService.getPolicyBenefitsConfig().subscribe(data => {
      if (data) {
        if(grossupFieldName)
          this.setFormValue(grossupFieldName, data.grossupApplied);
        
        if(reimByFieldName)
          this.setFormValue(reimByFieldName, data.reimbursementApplied);

        if(showCoreFlexField)
          this.setFormValue(showCoreFlexField, (data.benefitPackageTypeCode && data.benefitPackageTypeCode == 'COREFLEX'));
      }
    });
  }

  // prePopulateFields(grossupFieldName: string, reimByFieldName: string, showCoreFlexField: string) {
  //   this.policyService.getPolicyInfo().subscribe(data => {
  //     if (data && data.generalInfo) {
  //       if(grossupFieldName)
  //         this.setFormValue(grossupFieldName, data.generalInfo.grossupApplied);
        
  //       if(reimByFieldName)
  //         this.setFormValue(reimByFieldName, data.generalInfo.reimbursementApplied);

  //       if(showCoreFlexField)
  //         this.setFormValue(showCoreFlexField, (data.generalInfo.benefitPackageType && data.generalInfo.benefitPackageType == 'COREFLEX'));
  //     }
  //   });
  // }

  setParentFormData(formName: string) {
    this.policyService.getPolicyInfo().subscribe(response => {
      if(response) {
        let obj = response[formName];

        if(obj) {
          this.formObj.patchValue(obj);
        }
      }      
    });
  }

  setPolicyStatus(requestObj): any {
    return this.navigationService.setPolicyStatus(this.router.url, requestObj);
  }

  removeDynamicFormValidation() {
    for(const field in this.formObj.controls) {
      let validator;
 
      if(this.formObj.get(field).validator) {
        validator = this.formObj.get(field).validator({} as AbstractControl);
        if(validator && validator.required) {
          this.validatorFields.push(field);
          this.setFormValidator(field, null);
        }
      }
      if(field !== 'benefitAuthorizedInd' && field !== 'differTypeCode') {
        this.formObj.get(field).setValue(null);
      }
    }
    this.formObj.updateValueAndValidity();
  }

  setDynamicFormValidation() {
    for(const field in this.formObj.controls) {
      if(this.validatorFields.includes(field)){
        this.setFormValidator(field, Validators.required);
      }  
    }
    this.formObj.updateValueAndValidity();
  }

  ngOnDestroy(): void {
    // if (this.policyServiceSetValueSubscriber$)
    //   this.policyServiceSetValueSubscriber$.unsubscribe();
    
    // if(this.policyServiceParentSubscriber$)
    //   this.policyServiceParentSubscriber$.unsubscribe();

    // if(this.policyServiceTabSubscriber$)
    //   this.policyServiceTabSubscriber$.unsubscribe();

    for(const field in this.formObj.controls) {
      let validator;
 
      if(this.formObj.get(field).validator) {
        validator = this.formObj.get(field).validator({} as AbstractControl);
 
        if(validator && validator.required) {
          this.setFormValidator(field, null);
        }
      }
    }
  }

    // enable checkbox (April 01)
    enableControls(...controlList: string[]) {
      controlList.forEach(controlName => {
        this.formObj.controls[controlName].enable();
      });
    }
    
    // disable checkbox (April 01)
    disableControls(...controlList: string[]) {
      controlList.forEach(controlName => {
        this.formObj.controls[controlName].disable();
      });
    }
 
    // unchecked checkbox (April 01)
    uncheckedCheckbox(...controlList: string[]) {
      controlList.forEach(controlName => {
        this.formObj.controls[controlName].patchValue(false);
      });
    }   
  
    // Check whether entire form is empty or not. If empty then set null in request object so that empty icon can be set in Menu option.
   isFormEmpty(formObj: FormGroup): boolean {
    let emptyList = []; 
    for(const field in formObj.controls) {
      let value = formObj.get(field).value;

      if(value == false || value == null)
        emptyList.push('false');
      else if(value && value.length == 0)
        emptyList.push('false');
      else
        emptyList.push('true');
    }

    if(emptyList.indexOf('true') > -1)
      return false;
    else
      return true;    
   } 

   // This method will be called on Submit button to check whether benefits are filled up or not.
   isFormReadyToSubmit(data?: any): boolean {
    let isPolicyValid = true;
    //this.policyService.getPolicyInfo().subscribe(data => {
     if(data) {
       let policyBenefits = data['policyBenefitCategoryObject'];

       for (const field in policyBenefits) {
          if(field === 'compensationBenefitInd' && policyBenefits[field] == true && data['compensationService'] == null) 
            isPolicyValid = false;
          else if(field === 'duplicateHousingBenefitInd' && policyBenefits[field] == true && data['duplicateHousing'] == null)
            isPolicyValid = false;
          else if(field === 'finalMoveBenefitInd' && policyBenefits[field] == true && data['finalMove'] == null)
            isPolicyValid = false;
          else if(field === 'homeLeaveBenefitInd' && policyBenefits[field] == true && data['homeLeave'] == null)
            isPolicyValid = false;
          else if(field === 'homePurchaseBenefitInd' && policyBenefits[field] == true && data['homePurchase'] == null)
            isPolicyValid = false;
          else if(field === 'homeSaleBenefitInd' && policyBenefits[field] == true && data['homeSale'] == null)
            isPolicyValid = false;
          else if(field === 'houseHuntingBenefitInd' && policyBenefits[field] == true && data['houseHuntingTrip'] == null)
            isPolicyValid = false;
          else if(field === 'immigrationBenefitInd' && policyBenefits[field] == true && data['immigration'] == null)
            isPolicyValid = false;
          else if(field === 'langTrainBenefitInd' && policyBenefits[field] == true && data['languageTraining'] == null)
            isPolicyValid = false;
          else if(field === 'culturalTrainBenefitInd' && policyBenefits[field] == true && data['culturalTraining'] == null)
            isPolicyValid = false;
          else if(field === 'oneTimePmtBenefitInd' && policyBenefits[field] == true && data['oneTimePayment'] == null)
            isPolicyValid = false;
          else if(field === 'ongoingPmtBenefitInd' && policyBenefits[field] == true && data['ongoingPayment'] == null)
            isPolicyValid = false;
          else if(field === 'propMgmtBenefitInd' && policyBenefits[field] == true && data['propertyManagement'] == null)
            isPolicyValid = false;
          else if(field === 'assignHousingBenefitInd' && policyBenefits[field] == true && data['assignmentHousingCompSpons'] == null)
            isPolicyValid = false;
          else if(field === 'tempLivingBenefitInd' && policyBenefits[field] == true && data['tempLiving'] == null)
            isPolicyValid = false;
          else if(field === 'hhgBenefitInd' && policyBenefits[field] == true && data['houseHoldGoods'] == null)
            isPolicyValid = false;
          else if(field === 'usRentAssistBenefitInd' && policyBenefits[field] == true && data['usRentalAssistance'] == null)
            isPolicyValid = false;
          else if(field === 'preAcceptanceBenefitInd' && policyBenefits[field] == true && data['preAcceptanceService'] == null)
            isPolicyValid = false;
          else if(field === 'destinationServiceBenefitInd' && policyBenefits[field] == true && data['destinationServices'] == null)
            isPolicyValid = false;
       }
     }
    //});

    return isPolicyValid;
   }

   // This method will check whitespaces in inputbox and show the required field validation
   checkEmptyString(controlname: string) {
    var val = this.formObj.get(controlname).value.trim();
    if(val === "")
      this.formObj.get(controlname).patchValue(null);
    else {
      this.formObj.get(controlname).patchValue(val.trim());
    }
  }
}
