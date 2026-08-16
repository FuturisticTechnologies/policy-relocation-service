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
import { NgxUiLoaderService } from 'ngx-ui-loader';
import Swal from "sweetalert2";

import { CurrencyTypeList } from '@app/policy/data';

@Component({
  selector: 'app-home-sale',
  templateUrl: './home-sale.component.html',
  styleUrls: ['./home-sale.component.css']
})
export class HomeSaleComponent extends BaseComponent implements OnInit, OnDestroy {

  // Variables Declaration
  policyInfo: any;
  requestObj = {};
  chkEnum = CommonConstants.CHKBoxType;
  actionType = CommonConstants.ActionType;
  parentForm = 'homeSale';

  employeeType: string;   // CURREMP|NEWHIRE|BOTHEQUL|BOTHDIFF
  homeOwnerType: string;  // HOMEOWNR|RENTER|BOTHEQUL|BOTHDIFF

  // Tabs List
  directReimWithGrossUpTabs = [];
  directReimWithOutGrossUpTabs = [];
  bvoTabs = [];
  gboTabs = [];
  marketingAssistanceTabs = [];
  lossOnSaleTabs = [];
  bonusTabs = [];

  // Classes
  ltDirectReimWithGrossUpObj: TabFactory;
  ltDirectReimWithOutGrossUpObj: TabFactory;
  ltBvoObj: TabFactory;

  ltGboObj: TabFactory;
  ltMarketingAssistanceObj: TabFactory;
  ltLossOnSaleObj: TabFactory;
  ltBonusObj: TabFactory;

  // Pass data to child components
  notify: Subject<boolean> = new Subject();

  // Subscription
  policyDataSub$: Subscription;
  saveData$: Subscription;
  get$: Subscription;
  data$: Subscription;

  // Tab Data List
  directReimGrossUpFormDataList = [];
  directReimWithOutGrossUFormDataList = [];
  bvoFormDataList = [];
  gboFormDataList = [];
  marketingAssistanceFormDataList = [];
  lossOnSaleFormDataList = [];
  bonusFormDataList = [];

  inspectionsFormDataList = [];


  currencyTypeList = CurrencyTypeList;

  formLabel = CommonConstants.FormLabel;

  // Constructor
  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private ngxService: NgxUiLoaderService ) { 

    super(router, fb, policyService, navigationService);

    this.ltDirectReimWithGrossUpObj = new TabFactory();
    this.ltDirectReimWithOutGrossUpObj = new TabFactory();
    this.ltBvoObj = new TabFactory();
    this.ltGboObj = new TabFactory();
    this.ltMarketingAssistanceObj = new TabFactory();
    this.ltLossOnSaleObj = new TabFactory();
    this.ltBonusObj = new TabFactory();
  }

  ngOnInit(): void {
    this.createMainForm();
    this.getPolicyInfo();        
  }

  ngDoCheck()
  {
     if(this.formObj.controls['homeSaleDrWithGrossUpSaleOffering'].value){
      this.disableControls('homeSaleDrWithGrossUpIneligible', 
        'directReimWithGrossUpEmpTypeIndIneligible',
        'directReimWithGrossUpHomeTypeIndIneligible',
        'homeSaleDrWithGrossUpTransfereeOpsOut',
        'directReimWithGrossUpEmpTypeIndTransfereeOpsOut',
        'directReimWithGrossUpHomeTypeIndTransfereeOpsOut');  // disable checkbox 
    }  
    if(this.formObj.controls['homeSaleDrWithoutGrossUpSaleOffering'].value){
      this.disableControls('homeSaleDrWithoutGrossUpTransfereeOpsOut', 
        'directReimWithOutGrossUpEmpTypeIndTransfereeOpsOut',
        'directReimWithOutGrossUpHomeTypeIndTransfereeOpsOut',
        'homeSaleDrWithoutGrossUpIneligible',
        'directReimWithOutGrossUpEmpTypeIndIneligible',
        'directReimWithOutGrossUpHomeTypeIndIneligible');  // disable checkbox	
      }
    if(this.formObj.controls['homeSaleDrWithoutGrossUpIneligible'].value){
      this.disableControls('homeSaleDrWithoutGrossUpTransfereeOpsOut', 
        'directReimWithOutGrossUpEmpTypeIndTransfereeOpsOut',
        'directReimWithOutGrossUpHomeTypeIndTransfereeOpsOut',
        'homeSaleDrWithoutGrossUpSaleOffering',
        'directReimWithOutGrossUpEmpTypeIndSaleOffering',
        'directReimWithOutGrossUpHomeTypeIndSaleOffering');  // disable checkbox	
      }
    if(this.formObj.controls['homeSaleDrWithoutGrossUpTransfereeOpsOut'].value){
      this.disableControls('homeSaleDrWithoutGrossUpSaleOffering', 
        'directReimWithOutGrossUpEmpTypeIndSaleOffering',
        'directReimWithOutGrossUpHomeTypeIndSaleOffering',
        'homeSaleDrWithoutGrossUpIneligible',
        'directReimWithOutGrossUpEmpTypeIndIneligible',
        'directReimWithOutGrossUpHomeTypeIndIneligible');  // disable checkbox	
      }
    if(this.formObj.controls['homeSaleMarketingAssistSaleOffering'].value){
      this.disableControls('homeSaleMarketingAssistTransfereeOpsOut', 
        'marketingAssistanceEmpTypeIndTransfereeOpsOut',
        'markettingAssistanceHomeTypeIndTransfereeOpsOut',
        'homeSaleMarketingAssistIneligible',
        'marketingAssistanceEmpTypeIndIneligible',
        'markettingAssistanceHomeTypeIndIneligible');  // disable checkbox	
      }
    if(this.formObj.controls['homeSaleMarketingAssistIneligible'].value){
      this.disableControls('homeSaleMarketingAssistTransfereeOpsOut', 
        'marketingAssistanceEmpTypeIndTransfereeOpsOut',
        'markettingAssistanceHomeTypeIndTransfereeOpsOut',
        'homeSaleMarketingAssistSaleOffering',
        'marketingAssistanceEmpTypeIndSaleOffering',
        'markettingAssistanceHomeTypeIndSaleOffering');  // disable checkbox	
      }
    if(this.formObj.controls['homeSaleMarketingAssistTransfereeOpsOut'].value){
      this.disableControls('homeSaleMarketingAssistSaleOffering', 
        'marketingAssistanceEmpTypeIndSaleOffering',
        'markettingAssistanceHomeTypeIndSaleOffering',
        'homeSaleMarketingAssistIneligible',
        'marketingAssistanceEmpTypeIndIneligible',
        'markettingAssistanceHomeTypeIndIneligible');  // disable checkbox	
      }
    if(this.formObj.controls['homeSaleDrWithGrossUpIneligible'].value){
      this.disableControls('homeSaleDrWithGrossUpSaleOffering', 
        'directReimWithGrossUpEmpTypeIndSaleOffering',
        'directReimWithGrossUpHomeTypeIndSaleOffering',
        'homeSaleDrWithGrossUpTransfereeOpsOut',
        'directReimWithGrossUpEmpTypeIndTransfereeOpsOut',
        'directReimWithGrossUpHomeTypeIndTransfereeOpsOut');  // disable checkbox 	
      }
    if(this.formObj.controls['homeSaleDrWithGrossUpSaleOffering'].value){
      this.disableControls('homeSaleDrWithGrossUpIneligible', 
        'directReimWithGrossUpEmpTypeIndIneligible',
        'directReimWithGrossUpHomeTypeIndIneligible',
        'homeSaleDrWithGrossUpTransfereeOpsOut',
        'directReimWithGrossUpEmpTypeIndTransfereeOpsOut',
        'directReimWithGrossUpHomeTypeIndTransfereeOpsOut');  // disable checkbox  	
      }
    if(this.formObj.controls['homeSaleDrWithGrossUpTransfereeOpsOut'].value){
      this.disableControls('homeSaleDrWithGrossUpSaleOffering', 
       'directReimWithGrossUpEmpTypeIndSaleOffering',
       'directReimWithGrossUpHomeTypeIndSaleOffering',
       'homeSaleDrWithGrossUpIneligible',
       'directReimWithGrossUpEmpTypeIndIneligible',
       'directReimWithGrossUpHomeTypeIndIneligible');  // disable checkbox   	
      }                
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
      homeSaleDrWithGrossUp: [],
      homeSaleDrWithoutGrossUp: [],
      homeSaleBVO:[],
      homeSaleGBO: [],
      homeSaleMarketingAssist: [],
      lossOnSale: [],
      homeSaleBonus: [],

      directReimWithGrossUpEmpTypeInd: [],
      directReimWithGrossUpHomeTypeInd: [],
      directReimWithOutGrossUpEmpTypeInd: [],
      directReimWithOutGrossUpHomeTypeInd: [],

      bvopEmpTypeInd: [],
      bvopHomeTypeInd: [],

      gboEmpTypeInd: [],
      gboHomeTypeInd: [],

      marketingAssistanceEmpTypeInd: [],
      markettingAssistanceHomeTypeInd: [],

      lossOnSaleEmpTypeInd: [],
      lossOnSaleHomeTypeInd: [],

      bonusEmpTypeInd: [],
      bunusHomeTypeInd: [],

      directReimWithGrossUpList: [],
      directReimWithOutGrossUpList: [],
      bvoList: [],
      gboList: [],
      markettingAttistanceList: [],
      lossOnSaleList: [],
      bonusList: [],

      homeSaleComment: [''],

      homeSaleDrWithGrossUpIneligible: [''],
      directReimWithGrossUpEmpTypeIndIneligible: [''],
      directReimWithGrossUpHomeTypeIndIneligible: [''],
      homeSaleDrWithGrossUpSaleOffering: [''],
      directReimWithGrossUpEmpTypeIndSaleOffering: [''],
      directReimWithGrossUpHomeTypeIndSaleOffering: [''],      
      homeSaleDrWithGrossUpTransfereeOpsOut: [''],
      directReimWithGrossUpEmpTypeIndTransfereeOpsOut: [''],
      directReimWithGrossUpHomeTypeIndTransfereeOpsOut: [''],

      homeSaleDrWithoutGrossUpSaleOffering: [''],
      directReimWithOutGrossUpEmpTypeIndSaleOffering: [''],
      directReimWithOutGrossUpHomeTypeIndSaleOffering: [''],
      homeSaleDrWithoutGrossUpIneligible: [''],
      directReimWithOutGrossUpEmpTypeIndIneligible: [''],
      directReimWithOutGrossUpHomeTypeIndIneligible: [''],
      homeSaleDrWithoutGrossUpTransfereeOpsOut: [''],
      directReimWithOutGrossUpEmpTypeIndTransfereeOpsOut: [''],
      directReimWithOutGrossUpHomeTypeIndTransfereeOpsOut: [''],

      homeSaleMarketingAssistSaleOffering: [''],
      marketingAssistanceEmpTypeIndSaleOffering: [''],
      markettingAssistanceHomeTypeIndSaleOffering: [''],
      homeSaleMarketingAssistIneligible: [''],
      marketingAssistanceEmpTypeIndIneligible: [''],
      markettingAssistanceHomeTypeIndIneligible: [''],
      homeSaleMarketingAssistTransfereeOpsOut: [''],
      marketingAssistanceEmpTypeIndTransfereeOpsOut: [''],
      markettingAssistanceHomeTypeIndTransfereeOpsOut: [''],
      notApplicableIneligible: [''],
      notApplicableTransfereeOpsOut: ['']
    });
  }

  // Direct Reim with gross up Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  directReimWithGrossupCheckBoxes_onChange(e, btnId) {
    this.directReimWithGrossUpTabs = this.checkBoxes_onChange(e, btnId, this.ltDirectReimWithGrossUpObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('directReimWithGrossUpList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('directReimWithGrossUpList', null);
    }
  }

  // Home Sale dir reim with gross up
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  directReimWithOutGrossupCheckBoxes_onChange(e, btnId) {    
    this.directReimWithOutGrossUpTabs = this.checkBoxes_onChange(e, btnId, this.ltDirectReimWithOutGrossUpObj);
    
    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('directReimWithOutGrossUpList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('directReimWithOutGrossUpList', null);
    }
  }

  directReimWithOutGrossupCheckBoxesSaleOffering_onChange(e, btnId) {    
    this.directReimWithOutGrossUpTabs = this.checkBoxes_onChange(e, btnId, this.ltDirectReimWithOutGrossUpObj);
    
    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.disableControls('homeSaleDrWithoutGrossUpTransfereeOpsOut', 
        'directReimWithOutGrossUpEmpTypeIndTransfereeOpsOut',
        'directReimWithOutGrossUpHomeTypeIndTransfereeOpsOut',
        'homeSaleDrWithoutGrossUpIneligible',
        'directReimWithOutGrossUpEmpTypeIndIneligible',
        'directReimWithOutGrossUpHomeTypeIndIneligible');  // disable checkbox	

      this.setFormValidator('directReimWithOutGrossUpList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.uncheckedCheckbox('directReimWithOutGrossUpEmpTypeIndSaleOffering', 
        'directReimWithOutGrossUpHomeTypeIndSaleOffering');  // uncheck checkbox
        
      this.directReimWithOutGrossUpTabs = this.checkBoxes_onChange(e, this.chkEnum.ChkEmpType, this.ltDirectReimWithOutGrossUpObj);
      this.directReimWithOutGrossUpTabs = this.checkBoxes_onChange(e, this.chkEnum.ChkHomeOwner, this.ltDirectReimWithOutGrossUpObj);
      
      this.enableControls('homeSaleDrWithoutGrossUpTransfereeOpsOut', 
        'directReimWithOutGrossUpEmpTypeIndTransfereeOpsOut',
        'directReimWithOutGrossUpHomeTypeIndTransfereeOpsOut',
        'homeSaleDrWithoutGrossUpIneligible',
        'directReimWithOutGrossUpEmpTypeIndIneligible',
        'directReimWithOutGrossUpHomeTypeIndIneligible');  // enable checkbox

      this.setFormValidator('directReimWithOutGrossUpList', null);
    }
  }

  directReimWithOutGrossupCheckBoxesIneligible_onChange(e, btnId) {    
    this.directReimWithOutGrossUpTabs = this.checkBoxes_onChange(e, btnId, this.ltDirectReimWithOutGrossUpObj);
    
    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.disableControls('homeSaleDrWithoutGrossUpTransfereeOpsOut', 
        'directReimWithOutGrossUpEmpTypeIndTransfereeOpsOut',
        'directReimWithOutGrossUpHomeTypeIndTransfereeOpsOut',
        'homeSaleDrWithoutGrossUpSaleOffering',
        'directReimWithOutGrossUpEmpTypeIndSaleOffering',
        'directReimWithOutGrossUpHomeTypeIndSaleOffering');  // disable checkbox	

      this.setFormValidator('directReimWithOutGrossUpList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.uncheckedCheckbox('directReimWithOutGrossUpEmpTypeIndIneligible', 
        'directReimWithOutGrossUpHomeTypeIndIneligible');  // uncheck checkbox
        
      this.directReimWithOutGrossUpTabs = this.checkBoxes_onChange(e, this.chkEnum.ChkEmpType, this.ltDirectReimWithOutGrossUpObj);
      this.directReimWithOutGrossUpTabs = this.checkBoxes_onChange(e, this.chkEnum.ChkHomeOwner, this.ltDirectReimWithOutGrossUpObj);
      
      this.enableControls('homeSaleDrWithoutGrossUpTransfereeOpsOut', 
        'directReimWithOutGrossUpEmpTypeIndTransfereeOpsOut',
        'directReimWithOutGrossUpHomeTypeIndTransfereeOpsOut',
        'homeSaleDrWithoutGrossUpSaleOffering',
        'directReimWithOutGrossUpEmpTypeIndSaleOffering',
        'directReimWithOutGrossUpHomeTypeIndSaleOffering');  // enable checkbox

      this.setFormValidator('directReimWithOutGrossUpList', null);
    }
  }

  directReimWithOutGrossupCheckBoxesTransfereeOpsOut_onChange(e, btnId) {    
    this.directReimWithOutGrossUpTabs = this.checkBoxes_onChange(e, btnId, this.ltDirectReimWithOutGrossUpObj);
    
    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.disableControls('homeSaleDrWithoutGrossUpSaleOffering', 
        'directReimWithOutGrossUpEmpTypeIndSaleOffering',
        'directReimWithOutGrossUpHomeTypeIndSaleOffering',
        'homeSaleDrWithoutGrossUpIneligible',
        'directReimWithOutGrossUpEmpTypeIndIneligible',
        'directReimWithOutGrossUpHomeTypeIndIneligible');  // disable checkbox

      this.setFormValidator('directReimWithOutGrossUpList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.uncheckedCheckbox('directReimWithOutGrossUpEmpTypeIndTransfereeOpsOut', 
        'directReimWithOutGrossUpHomeTypeIndTransfereeOpsOut');  // uncheck checkbox
        
      this.directReimWithOutGrossUpTabs = this.checkBoxes_onChange(e, this.chkEnum.ChkEmpType, this.ltDirectReimWithOutGrossUpObj);
      this.directReimWithOutGrossUpTabs = this.checkBoxes_onChange(e, this.chkEnum.ChkHomeOwner, this.ltDirectReimWithOutGrossUpObj);
      
      this.enableControls('homeSaleDrWithoutGrossUpSaleOffering', 
        'directReimWithOutGrossUpEmpTypeIndSaleOffering',
        'directReimWithOutGrossUpHomeTypeIndSaleOffering',
        'homeSaleDrWithoutGrossUpIneligible',
        'directReimWithOutGrossUpEmpTypeIndIneligible',
        'directReimWithOutGrossUpHomeTypeIndIneligible');  // enable checkbox

      this.setFormValidator('directReimWithOutGrossUpList', null);
    }
  }  

  directReimWithGrossupCheckBoxesSaleOffering_onChange(e, btnId) {    
    this.directReimWithGrossUpTabs = this.checkBoxes_onChange(e, btnId, this.ltDirectReimWithGrossUpObj);
       
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.disableControls('homeSaleDrWithGrossUpIneligible', 
        'directReimWithGrossUpEmpTypeIndIneligible',
        'directReimWithGrossUpHomeTypeIndIneligible',
        'homeSaleDrWithGrossUpTransfereeOpsOut',
        'directReimWithGrossUpEmpTypeIndTransfereeOpsOut',
        'directReimWithGrossUpHomeTypeIndTransfereeOpsOut');  // disable checkbox 

      // Set the Required Field Validation on Benefit checkbox event
      this.setFormValidator('directReimWithGrossUpList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.uncheckedCheckbox('directReimWithGrossUpEmpTypeIndSaleOffering', 
        'directReimWithGrossUpHomeTypeIndSaleOffering');  // uncheck checkbox
      
      this.directReimWithGrossUpTabs = this.checkBoxes_onChange(e, this.chkEnum.ChkEmpType, this.ltDirectReimWithGrossUpObj);
      this.directReimWithGrossUpTabs = this.checkBoxes_onChange(e, this.chkEnum.ChkHomeOwner, this.ltDirectReimWithGrossUpObj);
      
      this.enableControls('homeSaleDrWithGrossUpIneligible', 
        'directReimWithGrossUpEmpTypeIndIneligible',
        'directReimWithGrossUpHomeTypeIndIneligible',
        'homeSaleDrWithGrossUpTransfereeOpsOut',
        'directReimWithGrossUpEmpTypeIndTransfereeOpsOut',
        'directReimWithGrossUpHomeTypeIndTransfereeOpsOut');  // enable checkbox 

      this.setFormValidator('directReimWithGrossUpList', null);
    }
  }

  directReimWithGrossupCheckBoxesIneligible_onChange(e, btnId) {    
    this.directReimWithGrossUpTabs = this.checkBoxes_onChange(e, btnId, this.ltDirectReimWithGrossUpObj);
    
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.disableControls('homeSaleDrWithGrossUpSaleOffering', 
        'directReimWithGrossUpEmpTypeIndSaleOffering',
        'directReimWithGrossUpHomeTypeIndSaleOffering',
        'homeSaleDrWithGrossUpTransfereeOpsOut',
        'directReimWithGrossUpEmpTypeIndTransfereeOpsOut',
        'directReimWithGrossUpHomeTypeIndTransfereeOpsOut');  // disable checkbox 
      
      // Set the Required Field Validation on Benefit checkbox event
      this.setFormValidator('directReimWithGrossUpList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.uncheckedCheckbox('directReimWithGrossUpEmpTypeIndIneligible', 
        'directReimWithGrossUpHomeTypeIndIneligible');  // uncheck checkbox 

      this.directReimWithGrossUpTabs = this.checkBoxes_onChange(e, this.chkEnum.ChkEmpType, this.ltDirectReimWithGrossUpObj);
      this.directReimWithGrossUpTabs = this.checkBoxes_onChange(e, this.chkEnum.ChkHomeOwner, this.ltDirectReimWithGrossUpObj);
      
      this.enableControls('homeSaleDrWithGrossUpSaleOffering', 
        'directReimWithGrossUpEmpTypeIndSaleOffering',
        'directReimWithGrossUpHomeTypeIndSaleOffering',
        'homeSaleDrWithGrossUpTransfereeOpsOut',
        'directReimWithGrossUpEmpTypeIndTransfereeOpsOut',
        'directReimWithGrossUpHomeTypeIndTransfereeOpsOut');  // enable checkbox 

      this.setFormValidator('directReimWithGrossUpList', null);
    }
  }

  directReimWithGrossupCheckBoxesTransfereeOpsOut_onChange(e, btnId) {    
    this.directReimWithGrossUpTabs = this.checkBoxes_onChange(e, btnId, this.ltDirectReimWithGrossUpObj);
    
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.disableControls('homeSaleDrWithGrossUpSaleOffering', 
       'directReimWithGrossUpEmpTypeIndSaleOffering',
       'directReimWithGrossUpHomeTypeIndSaleOffering',
       'homeSaleDrWithGrossUpIneligible',
       'directReimWithGrossUpEmpTypeIndIneligible',
       'directReimWithGrossUpHomeTypeIndIneligible');  // disable checkbox 

      // Set the Required Field Validation on Benefit checkbox event
      this.setFormValidator('directReimWithGrossUpList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.uncheckedCheckbox('directReimWithGrossUpEmpTypeIndTransfereeOpsOut', 
        'directReimWithGrossUpHomeTypeIndTransfereeOpsOut');  // uncheck checkbox 

      this.directReimWithGrossUpTabs = this.checkBoxes_onChange(e, this.chkEnum.ChkEmpType, this.ltDirectReimWithGrossUpObj);
      this.directReimWithGrossUpTabs = this.checkBoxes_onChange(e, this.chkEnum.ChkHomeOwner, this.ltDirectReimWithGrossUpObj);
            
      this.enableControls('homeSaleDrWithGrossUpSaleOffering', 
       'directReimWithGrossUpEmpTypeIndSaleOffering',
       'directReimWithGrossUpHomeTypeIndSaleOffering',
       'homeSaleDrWithGrossUpIneligible',
       'directReimWithGrossUpEmpTypeIndIneligible',
       'directReimWithGrossUpHomeTypeIndIneligible');  // enable checkbox 

      this.setFormValidator('directReimWithGrossUpList', null);
    }
  }

  // Home Sale  bonus
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  bonusCheckBoxes_onChange(e, btnId) {    
    this.bonusTabs = this.checkBoxes_onChange(e, btnId, this.ltBonusObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('bonusList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('bonusList', null);
    }
  }

  // Home Sale BVO Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  bvoCheckBoxes_onChange(e, btnId) {    
    this.bvoTabs = this.checkBoxes_onChange(e, btnId, this.ltBvoObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('bvoList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('bvoList', null);
    }
  }

  //GBO Checkboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  gboCheckBoxes_onChange(e, btnId) {    
    this.gboTabs = this.checkBoxes_onChange(e, btnId, this.ltGboObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('gboList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('gboList', null);
    }
  }

  //Marketing assistance
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  marketingAssistanceCheckBoxes_onChange(e, btnId) {    
    this.marketingAssistanceTabs = this.checkBoxes_onChange(e, btnId, this.ltMarketingAssistanceObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('markettingAttistanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('markettingAttistanceList', null);
    }
  }

  marketingAssistanceCheckBoxesSaleOffering_onChange(e, btnId) {    
    this.marketingAssistanceTabs = this.checkBoxes_onChange(e, btnId, this.ltMarketingAssistanceObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.disableControls('homeSaleMarketingAssistTransfereeOpsOut', 
        'marketingAssistanceEmpTypeIndTransfereeOpsOut',
        'markettingAssistanceHomeTypeIndTransfereeOpsOut',
        'homeSaleMarketingAssistIneligible',
        'marketingAssistanceEmpTypeIndIneligible',
        'markettingAssistanceHomeTypeIndIneligible');  // disable checkbox	

      this.setFormValidator('markettingAttistanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.uncheckedCheckbox('marketingAssistanceEmpTypeIndSaleOffering', 
        'markettingAssistanceHomeTypeIndSaleOffering');  // uncheck checkbox 
		
      this.marketingAssistanceTabs = this.checkBoxes_onChange(e, this.chkEnum.ChkEmpType, this.ltMarketingAssistanceObj);
      this.marketingAssistanceTabs = this.checkBoxes_onChange(e, this.chkEnum.ChkHomeOwner, this.ltMarketingAssistanceObj);

      this.enableControls('homeSaleMarketingAssistTransfereeOpsOut', 
        'marketingAssistanceEmpTypeIndTransfereeOpsOut',
        'markettingAssistanceHomeTypeIndTransfereeOpsOut',
        'homeSaleMarketingAssistIneligible',
        'marketingAssistanceEmpTypeIndIneligible',
        'markettingAssistanceHomeTypeIndIneligible');  // enable checkbox	

      this.setFormValidator('markettingAttistanceList', null);
    }
  }

  marketingAssistanceCheckBoxesIneligible_onChange(e, btnId) {    
    this.marketingAssistanceTabs = this.checkBoxes_onChange(e, btnId, this.ltMarketingAssistanceObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.disableControls('homeSaleMarketingAssistTransfereeOpsOut', 
        'marketingAssistanceEmpTypeIndTransfereeOpsOut',
        'markettingAssistanceHomeTypeIndTransfereeOpsOut',
        'homeSaleMarketingAssistSaleOffering',
        'marketingAssistanceEmpTypeIndSaleOffering',
        'markettingAssistanceHomeTypeIndSaleOffering');  // disable checkbox

      this.setFormValidator('markettingAttistanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.uncheckedCheckbox('marketingAssistanceEmpTypeIndIneligible', 
        'markettingAssistanceHomeTypeIndIneligible');  // uncheck checkbox 

      this.marketingAssistanceTabs = this.checkBoxes_onChange(e, this.chkEnum.ChkEmpType, this.ltMarketingAssistanceObj);
      this.marketingAssistanceTabs = this.checkBoxes_onChange(e, this.chkEnum.ChkHomeOwner, this.ltMarketingAssistanceObj);

      this.enableControls('homeSaleMarketingAssistTransfereeOpsOut', 
        'marketingAssistanceEmpTypeIndTransfereeOpsOut',
        'markettingAssistanceHomeTypeIndTransfereeOpsOut',
        'homeSaleMarketingAssistSaleOffering',
        'marketingAssistanceEmpTypeIndSaleOffering',
        'markettingAssistanceHomeTypeIndSaleOffering');  // enable checkbox	

      this.setFormValidator('markettingAttistanceList', null);
    }
  }

  marketingAssistanceCheckBoxesTransfereeOpsOut_onChange(e, btnId) {    
    this.marketingAssistanceTabs = this.checkBoxes_onChange(e, btnId, this.ltMarketingAssistanceObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.disableControls('homeSaleMarketingAssistSaleOffering', 
        'marketingAssistanceEmpTypeIndSaleOffering',
        'markettingAssistanceHomeTypeIndSaleOffering',
        'homeSaleMarketingAssistIneligible',
        'marketingAssistanceEmpTypeIndIneligible',
        'markettingAssistanceHomeTypeIndIneligible');  // disable checkbox	

      this.setFormValidator('markettingAttistanceList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.uncheckedCheckbox('marketingAssistanceEmpTypeIndTransfereeOpsOut', 
        'markettingAssistanceHomeTypeIndTransfereeOpsOut');  // uncheck checkbox 		

      this.marketingAssistanceTabs = this.checkBoxes_onChange(e, this.chkEnum.ChkEmpType, this.ltMarketingAssistanceObj);
      this.marketingAssistanceTabs = this.checkBoxes_onChange(e, this.chkEnum.ChkHomeOwner, this.ltMarketingAssistanceObj);

      this.enableControls('homeSaleMarketingAssistSaleOffering', 
        'marketingAssistanceEmpTypeIndSaleOffering',
        'markettingAssistanceHomeTypeIndSaleOffering',
        'homeSaleMarketingAssistIneligible',
        'marketingAssistanceEmpTypeIndIneligible',
        'markettingAssistanceHomeTypeIndIneligible');  // enable checkbox	

      this.setFormValidator('markettingAttistanceList', null);
    }
  }

  // Loss on saleCheckboxes
  // Params:
  //  e => checkbox event
  //  btnId => which checkbox is checked
  lossOnSaleCheckBoxes_onChange(e, btnId) {    
    this.lossOnSaleTabs = this.checkBoxes_onChange(e, btnId, this.ltLossOnSaleObj);

    // Set the Required Field Validation on Benefit checkbox event
    if (btnId === this.chkEnum.ChkBenefit && e.target.checked) {
      this.setFormValidator('lossOnSaleList', Validators.required);
    } else if (btnId === this.chkEnum.ChkBenefit && !e.checked) {
      this.setFormValidator('lossOnSaleList', null);
    }
  }

  save(actionType) {
    this.directReimGrossUpFormDataList = [];
    this.directReimWithOutGrossUFormDataList = [];
    this.bvoFormDataList = [];
    this.inspectionsFormDataList = [];
    this.marketingAssistanceFormDataList = [];
    this.lossOnSaleFormDataList = [];
    this.bonusFormDataList = [];

    this.resetValidation(this.ltDirectReimWithGrossUpObj, 
                         this.ltDirectReimWithOutGrossUpObj,
                         this.ltBvoObj,
                         this.ltGboObj,
                         this.ltMarketingAssistanceObj,
                         this.ltLossOnSaleObj,
                         this.ltBonusObj);  // Reset All Validation 

    this.notify.next(true);
    this.saveData(actionType);
  }

  saveData(actionType) {    
    this.formObj.get('directReimWithGrossUpList').patchValue(this.directReimGrossUpFormDataList);
    this.formObj.get('directReimWithOutGrossUpList').patchValue(this.directReimWithOutGrossUFormDataList);
    this.formObj.get('bvoList').patchValue(this.bvoFormDataList);
    this.formObj.get('gboList').patchValue(this.inspectionsFormDataList);
    this.formObj.get('markettingAttistanceList').patchValue(this.marketingAssistanceFormDataList);
    this.formObj.get('lossOnSaleList').patchValue(this.lossOnSaleFormDataList);
    this.formObj.get('bonusList').patchValue(this.bonusFormDataList);

    this.policyInfo = super.setPolicyStatus(this.policyInfo);
    
    // Validate All Tabs data
    let isFormValid = this.isFormValid(this.formObj, this.ltDirectReimWithGrossUpObj, 
                                                    this.ltDirectReimWithOutGrossUpObj,
                                                    this.ltBvoObj,
                                                    this.ltGboObj,
                                                    this.ltMarketingAssistanceObj,
                                                    this.ltLossOnSaleObj,
                                                    this.ltBonusObj);

    if(!isFormValid)
    {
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
      'homeSale': isFormEmpty ? null : this.formObj.value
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

  getDirectReimGrossUpFormData(formData) { 
    this.directReimGrossUpFormDataList.push(formData);      
  }

  getDirectReimWithOutGrossUpFormData(formData) {
    this.directReimWithOutGrossUFormDataList.push(formData);
  }

  getBvoFormData(formData) {
    this.bvoFormDataList.push(formData);
  }

  getGBOFormData(formData) {
    this.inspectionsFormDataList.push(formData);
  }

  getMarketingAssistanceFormData(formData) {
    this.marketingAssistanceFormDataList.push(formData);
  }

  getLossOnSaleFormData(formData) {
    this.lossOnSaleFormDataList.push(formData);
  }

  getBonusFormData(formData) {
    this.bonusFormDataList.push(formData);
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
      else if (actionType == this.actionType.Next) {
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
      //Direct Reim With GrossUP Tab
      if(this.formObj.controls['homeSaleDrWithGrossUpSaleOffering'].value){
        this.ltDirectReimWithGrossUpObj.param = this.ltDirectReimWithGrossUpObj
                                        .setBenefitCheckboxes(obj[this.parentForm], 'homeSaleDrWithGrossUpSaleOffering', 'directReimWithGrossUpEmpTypeIndSaleOffering', 'directReimWithGrossUpHomeTypeIndSaleOffering').param;
        
        this.directReimWithGrossUpTabs = this.ltDirectReimWithGrossUpObj.perform(this.ltDirectReimWithGrossUpObj.param);
        }
        
      if(this.formObj.controls['homeSaleDrWithGrossUpTransfereeOpsOut'].value){
        this.ltDirectReimWithGrossUpObj.param = this.ltDirectReimWithGrossUpObj
                                        .setBenefitCheckboxes(obj[this.parentForm], 'homeSaleDrWithGrossUpTransfereeOpsOut', 'directReimWithGrossUpEmpTypeIndTransfereeOpsOut', 'directReimWithGrossUpHomeTypeIndTransfereeOpsOut').param;
        
        this.directReimWithGrossUpTabs = this.ltDirectReimWithGrossUpObj.perform(this.ltDirectReimWithGrossUpObj.param);
        }
        
      if(this.formObj.controls['homeSaleDrWithGrossUpIneligible'].value){
        this.ltDirectReimWithGrossUpObj.param = this.ltDirectReimWithGrossUpObj
                                        .setBenefitCheckboxes(obj[this.parentForm], 'homeSaleDrWithGrossUpIneligible', 'directReimWithGrossUpEmpTypeIndIneligible', 'directReimWithGrossUpHomeTypeIndIneligible').param;
        
        this.directReimWithGrossUpTabs = this.ltDirectReimWithGrossUpObj.perform(this.ltDirectReimWithGrossUpObj.param);
        }

      //Direct Reim Without GrossUp Tab
      if(this.formObj.controls['homeSaleDrWithoutGrossUpSaleOffering'].value){
			  this.ltDirectReimWithOutGrossUpObj.param = this.ltDirectReimWithOutGrossUpObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'homeSaleDrWithoutGrossUpSaleOffering', 'directReimWithOutGrossUpEmpTypeIndSaleOffering', 'directReimWithOutGrossUpHomeTypeIndSaleOffering').param;

			  this.directReimWithOutGrossUpTabs = this.ltDirectReimWithOutGrossUpObj.perform(this.ltDirectReimWithOutGrossUpObj.param);
        }
        
      if(this.formObj.controls['homeSaleDrWithoutGrossUpTransfereeOpsOut'].value){
		    this.ltDirectReimWithOutGrossUpObj.param = this.ltDirectReimWithOutGrossUpObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'homeSaleDrWithoutGrossUpTransfereeOpsOut', 'directReimWithOutGrossUpEmpTypeIndTransfereeOpsOut', 'directReimWithOutGrossUpHomeTypeIndTransfereeOpsOut').param;

		    this.directReimWithOutGrossUpTabs = this.ltDirectReimWithOutGrossUpObj.perform(this.ltDirectReimWithOutGrossUpObj.param);
        }
        
      if(this.formObj.controls['homeSaleDrWithoutGrossUpIneligible'].value){
		    this.ltDirectReimWithOutGrossUpObj.param = this.ltDirectReimWithOutGrossUpObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'homeSaleDrWithoutGrossUpIneligible', 'directReimWithOutGrossUpEmpTypeIndIneligible', 'directReimWithOutGrossUpHomeTypeIndIneligible').param;

		    this.directReimWithOutGrossUpTabs = this.ltDirectReimWithOutGrossUpObj.perform(this.ltDirectReimWithOutGrossUpObj.param);
        }

      //BVO Tab
      this.ltBvoObj.param = this.ltBvoObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'homeSaleBVO', 'bvopEmpTypeInd', 'bvopHomeTypeInd').param;

      this.bvoTabs = this.ltBvoObj.perform(this.ltBvoObj.param);

      //GBO Tab
      this.ltGboObj.param = this.ltGboObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'homeSaleGBO', 'gboEmpTypeInd', 'gboHomeTypeInd').param;

      this.gboTabs = this.ltGboObj.perform(this.ltGboObj.param);

      //Marketing Assistance Tab
      if(this.formObj.controls['homeSaleMarketingAssistSaleOffering'].value){
			  this.ltMarketingAssistanceObj.param = this.ltMarketingAssistanceObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'homeSaleMarketingAssistSaleOffering', 'marketingAssistanceEmpTypeIndSaleOffering', 'markettingAssistanceHomeTypeIndSaleOffering').param;

			  this.marketingAssistanceTabs = this.ltMarketingAssistanceObj.perform(this.ltMarketingAssistanceObj.param);
        }
        
      if(this.formObj.controls['homeSaleMarketingAssistTransfereeOpsOut'].value){
		    this.ltMarketingAssistanceObj.param = this.ltMarketingAssistanceObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'homeSaleMarketingAssistTransfereeOpsOut', 'marketingAssistanceEmpTypeIndTransfereeOpsOut', 'markettingAssistanceHomeTypeIndTransfereeOpsOut').param;

		    this.marketingAssistanceTabs = this.ltMarketingAssistanceObj.perform(this.ltMarketingAssistanceObj.param);
        }
        
      if(this.formObj.controls['homeSaleMarketingAssistIneligible'].value){
		    this.ltMarketingAssistanceObj.param = this.ltMarketingAssistanceObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'homeSaleMarketingAssistIneligible', 'marketingAssistanceEmpTypeIndIneligible', 'markettingAssistanceHomeTypeIndIneligible').param;

		    this.marketingAssistanceTabs = this.ltMarketingAssistanceObj.perform(this.ltMarketingAssistanceObj.param);
        }

      //Loss On Sale Tab
      this.ltLossOnSaleObj.param = this.ltLossOnSaleObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'lossOnSale', 'lossOnSaleEmpTypeInd', 'lossOnSaleHomeTypeInd').param;

      this.lossOnSaleTabs = this.ltLossOnSaleObj.perform(this.ltLossOnSaleObj.param);

      //Bonus Tab
      this.ltBonusObj.param = this.ltBonusObj
                                .setBenefitCheckboxes(obj[this.parentForm], 'homeSaleBonus', 'bonusEmpTypeInd', 'bunusHomeTypeInd').param;

      this.bonusTabs = this.ltBonusObj.perform(this.ltBonusObj.param);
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
    
    if (this.get$)
      this.get$.unsubscribe();

    if (this.saveData$)
      this.saveData$.unsubscribe();

    if(this.data$)
      this.data$.unsubscribe();
  }
}