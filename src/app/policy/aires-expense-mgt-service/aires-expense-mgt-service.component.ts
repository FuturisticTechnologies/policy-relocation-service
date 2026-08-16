import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';

// Service Import
import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';

import { TabFactory } from '@app/policy/classes';
import { Subject, Subscription } from 'rxjs';
import { CommonConstants } from '@app/core/commonConstants/constants';

import { BaseComponent } from '@app/policy/base/base.component';
@Component({
  selector: 'app-aires-expense-mgt-service',
  templateUrl: './aires-expense-mgt-service.component.html',
  styleUrls: ['./aires-expense-mgt-service.component.css']
})
export class AiresExpenseMgtServiceComponent extends BaseComponent implements OnInit, OnDestroy {
    // Variables Declaration
    policyInfo: any;
    requestObj = {};
    chkEnum = CommonConstants.CHKBoxType;
    actionType = CommonConstants.ActionType;
  
    employeeType: string;   // CURREMP|NEWHIRE|BOTHEQUL|BOTHDIFF
    homeOwnerType: string;  // HOMEOWNR|RENTER|BOTHEQUL|BOTHDIFF
  
    // Tabs List
    airesExpenseTabs = [];
    bankFeeTabs = [];
    currencyExchangeLossTabs = [];
    
    // Classes
    ltAiresExpenseObj: TabFactory;
    ltBankFeeObj: TabFactory;
    ltCurrencyExchangeLossObj: TabFactory;
  
    // Pass data to child components
    notify: Subject<boolean> = new Subject();
  
    // Subscription
    policyDataSub$: Subscription;
    saveData$: Subscription;
    get$: Subscription;
 
    // Tab Data List
   airesExpenseFormDataList = [];
   bankFeeFormDataList = [];
   currencyExchangeLossFormDataList = [];

    // Constructor
    constructor(
     public router: Router,
     public fb: FormBuilder,
     public policyService: PolicyService,
     public commonService: CommonService,
     public navigationService: NavigationService ) { 
 
       super(router, fb, policyService, navigationService);
 
       this.ltAiresExpenseObj = new TabFactory();
       this.ltBankFeeObj = new TabFactory();
       this.ltCurrencyExchangeLossObj = new TabFactory();
   }
 
   ngOnInit(): void {
     this.getPolicyInfo();
     this.createMainForm();    
   }
 
   getPolicyInfo() {
     this.policyDataSub$ = this.policyService.getPolicyInfo().subscribe(data => {     
       
       if (data && data.generalInfo) {
         this.policyInfo = data;
         this.employeeType = data.generalInfo.employeeType;
         this.homeOwnerType = data.generalInfo.homeOwnerType;
         this.companyId = data.generalInfo.corporationPolicyId;
       }
     });
   }
 
     // This method is used to create Reactive Form.
     createMainForm() {
       this.formObj = this.fb.group( {
        expnMgmtServiceInd: [],
        expnMgmtServiceEmpTypeInd: [],
        expnMgmtServiceHomeTypeInd: [],
        expnMgmtServiceList: [],
        bankFeeInd: [],
        bankFeeEmpTypeInd: [],
        bankFeeHomeTypeInd: [],
        bankFeeList: [],
        exchgLossInd: [],
        exchgLossEmpTypeInd: [],
        exchgLossHomeTypeInd: [],
        exchgLossList: [],
         airesExpenseManagementComment: []
       });
     }
 
    //Aires Expense
   // Params:
   //  e => checkbox event
   //  btnId => which checkbox is checked
   airesExpenseCheckBoxes_onChange(e, btnId) {    
     
     this.airesExpenseTabs = this.checkBoxes_onChange(e, btnId, this.ltAiresExpenseObj);
 
     // Set the Required Field Validation on Benefit checkbox event
     if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
       this.setFormValidator('expnMgmtServiceList', Validators.required);
     } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
       this.setFormValidator('expnMgmtServiceList', null);
     }
   }
 
   // Bank fees check boxws
   // Params:
   //  e => checkbox event
   //  btnId => which checkbox is checked
   bankFeeCheckBoxes_onChange(e, btnId) {    
     this.bankFeeTabs = this.checkBoxes_onChange(e, btnId, this.ltBankFeeObj);
 
     // Set the Required Field Validation on Benefit checkbox event
     if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
       this.setFormValidator('bankFeeList', Validators.required);
     } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
       this.setFormValidator('bankFeeList', null);
     }
   }
 
     // Currency Exchange loss
   // Params:
   //  e => checkbox event
   //  btnId => which checkbox is checked
   currencyCheckBoxes_onChange(e, btnId) {
     this.currencyExchangeLossTabs = this.checkBoxes_onChange(e, btnId, this.ltCurrencyExchangeLossObj);
 
     // Set the Required Field Validation on Benefit checkbox event
     if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
       this.setFormValidator('exchgLossList', Validators.required);
     } else if (btnId === this.chkEnum.ChkBenefit && !e.target.checked) {
       this.setFormValidator('exchgLossList', null);
     }
   }
 
   save(actionType) {
     this.airesExpenseFormDataList = [];
     this.bankFeeFormDataList = [];
     this.currencyExchangeLossFormDataList = [];
 
     this.resetValidation(this.ltAiresExpenseObj, this.ltBankFeeObj, this.ltCurrencyExchangeLossObj);
     this.notify.next(true);
     this.saveData(actionType);
   }
 
   saveData(actionType) {
     
     this.formObj.get('expnMgmtServiceList').patchValue(this.airesExpenseFormDataList);
     this.formObj.get('bankFeeList').patchValue(this.bankFeeFormDataList);
     this.formObj.get('exchgLossList').patchValue(this.currencyExchangeLossFormDataList);

     this.policyInfo = super.setPolicyStatus(this.policyInfo);
     
     // Validate All Tabs data
     let isFormValid = this.isFormValid(this.formObj, this.ltAiresExpenseObj, this.ltBankFeeObj, this.ltCurrencyExchangeLossObj);
     if(!isFormValid)
       return false;
 
     const requestObj = {
       ...this.policyInfo,
       'airesExpManageService': this.formObj.value
     }
     
     this.saveData$ = this.policyService.savePolicy(requestObj).subscribe(response => {
       this.commonService.successAlert(CommonConstants.Message.DataSaved);
       this.getPolicyData(actionType, this.benefitId);
     });
   }
 
   getAiresExpenseFormData(formData) { 
     this.airesExpenseFormDataList.push(formData);      
   }
 
   getBankFeeFormData(formData) {
     this.bankFeeFormDataList.push(formData);
   }
 
   getCurrencyExchangeFormData(formData) {
     this.currencyExchangeLossFormDataList.push(formData);
   }
 
   // Get Data from Service Endpoint
   getPolicyData(actionType, benefitId) {
     this.get$ = this.policyService.getPolicy(this.companyId, benefitId).subscribe(response => {
      
      if (actionType == this.actionType.Save) {
        this.commonService.successAlert(CommonConstants.Message.SavedSuccess);
        this.router.navigate(['/viewPolicy']);
      }
       else if (actionType == this.actionType.Next) {
         this.policyService.setPolicyInfo(response);
         super.next();
       }
     });
   }
 
   back() {
     //this.router.navigateByUrl(`/policy/edit/policybenefits?id=${this.companyId}`);
     super.back();
   }
 
   ngOnDestroy(): void {
     if (this.policyDataSub$)
       this.policyDataSub$.unsubscribe();
     
     if (this.get$)
       this.get$.unsubscribe();
 
     if (this.saveData$)
       this.saveData$.unsubscribe();
   }
 }
 
