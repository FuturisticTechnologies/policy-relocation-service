import { CommonConstants } from '@app/core/commonConstants/constants';
import { ParamType } from '@app/policy/models/param-type';
import { Tabs } from './tabs';
import { FormGroup } from '@angular/forms';

export class Param implements ParamType {
    public isBenefitChecked: boolean;
    public isEmployeeTypeChecked: boolean;
    public isHomeOwnerChecked: boolean;
  
    constructor() {
      this.isBenefitChecked = false;
      this.isEmployeeTypeChecked = false;
      this.isHomeOwnerChecked = false;
    }
  }

export class TabFactory extends Tabs {
    public param: Param;  
    private errorTabList;  
    private isSingleFormValid: boolean = true;
    private tabName: string="";

  constructor(tabName?: string) {
    super();

    this.param = new Param();   
    this.errorTabList = []; 
    this.tabName = tabName;
  }

  public perform(param: Param): string[] {
    
    this.tabList = [];
    this.tabValueList = [];

    if (this.param.isBenefitChecked) {
      if (this.param.isEmployeeTypeChecked && this.param.isHomeOwnerChecked) {
        this.tabList.push(CommonConstants.TabEnum.currentEmployee_homeowner);
        this.tabList.push(CommonConstants.TabEnum.currentEmployee_renter);
        this.tabList.push(CommonConstants.TabEnum.newHire_homeowner);
        this.tabList.push(CommonConstants.TabEnum.newHire_renter);
        this._showTab = true;

        // Fill values of Tabs
        this.tabValueList.push({ name: CommonConstants.TabEnum.currentEmployee_homeowner, value: 'CURREEOWN'});
        this.tabValueList.push({ name: CommonConstants.TabEnum.currentEmployee_renter, value: 'CURREERENT'});
        this.tabValueList.push({ name: CommonConstants.TabEnum.newHire_homeowner, value: 'NEWHIREHOWNR'});
        this.tabValueList.push({ name: CommonConstants.TabEnum.newHire_renter, value: 'NEWHIRERENTER'});
      } else if (this.param.isEmployeeTypeChecked) {
        this.tabList.push(CommonConstants.TabEnum.currentEmployee);
        this.tabList.push(CommonConstants.TabEnum.newHire);
        this._showTab = true;

        // Fill values of Tabs
        this.tabValueList.push({ name: CommonConstants.TabEnum.currentEmployee, value: 'CURREE'});
        this.tabValueList.push({ name: CommonConstants.TabEnum.newHire, value: 'NEWHIRE'});
      } else if (this.param.isHomeOwnerChecked) {
        this.tabList.push(CommonConstants.TabEnum.homeOwner);
        this.tabList.push(CommonConstants.TabEnum.rental);
        this._showTab = true;

        // Fill values of Tabs
        this.tabValueList.push({ name: CommonConstants.TabEnum.homeOwner, value: 'HOMEOWNR'});
        this.tabValueList.push({ name: CommonConstants.TabEnum.rental, value: 'RENTER'});
      } else {
        this._showTab = false;
      }
    }

    return this.tabList;
  }

  public showTab(): boolean {
    return this._showTab;
  }

  public save(form: FormGroup) {
    console.log(form.value);
  }

  getTabValue(tabName): string {
    let result = this.tabValueList.filter(function(item) {
      return item.name == tabName;
    });

    if(result.length > 0)
      return result[0]['value'];
    else
      return undefined;
  }

  // Call this method before each Save/Submit/Next button click
  public resetInvalidTabs() {
    this.errorTabList = [];
  }

  // This method will create a list of invalid tabs
  public setInvalidTabs(tabName: string, formObj: FormGroup) {

    this.tabValueList.forEach(tab => {
      if(tab && (tab.name === tabName))
      this.errorTabList.push({tab: tabName, isValid: formObj.valid});
    });
  }

  // created by sonu for core flex start
  // This method will create a list of invalid tabs
  public setInvalidTabsCoreFlex(tabName: string, formObj: FormGroup) {

    let coreFlexTabValueList =[{name:'core',value:'core'},
                               {name:'flex',value:'flex'}]

    coreFlexTabValueList.forEach(tab => {
      if(tab && (tab.name === tabName))
      this.errorTabList.push({tab: tabName, isValid: formObj.valid});
    });
  }
  // created by sonu for core flex end

  public isTabFormsValid():boolean {
    
    if(this.errorTabList.length > 0)
      return false;
    else
      return true;
  }

  public getInvalidTabs() {
    return this.errorTabList;
  }

  // This method will show Error Icon on Tab
  public showError(tab: string): boolean {
    // Use the LATEST entry's validity for this tab (in case it was checked
    // more than once), rather than just checking whether it was ever checked.
    const latest = [...this.errorTabList].reverse().find(t => t.tab === tab);

    if (latest) {
      return latest.isValid === false;
    }
    return false;
  }

  set formValid(val: boolean) {
    this.isSingleFormValid = val;
  }

  get formValid(): boolean {
    return this.isSingleFormValid;
  }

  setBenefitCheckboxes(       
    formObj: any, 
    isBenefitChecked: string, 
    isEmployeeTypeChecked: string, 
    isHomeownerTypeChecked: string): TabFactory {
      
      if(formObj) {
        this.param.isBenefitChecked = formObj[isBenefitChecked];
        this.param.isEmployeeTypeChecked = formObj[isEmployeeTypeChecked];
        this.param.isHomeOwnerChecked = formObj[isHomeownerTypeChecked];          
      }
      else {
        this.param.isBenefitChecked = false;
        this.param.isEmployeeTypeChecked = false;
        this.param.isHomeOwnerChecked = false;
      }        

      return this;
  }
  
  // setBenefitCheckboxes(       
  //     formObj: any, 
  //     isBenefitChecked: string, 
  //     isEmployeeTypeChecked: string, 
  //     culturalTrainingEmployeeHomeTypeInd: string): TabFactory {
        
  //       if(formObj) {
  //         this.param.isBenefitChecked = formObj[isBenefitChecked];
  //         this.param.isEmployeeTypeChecked = formObj[isEmployeeTypeChecked];
  //         this.param.isHomeOwnerChecked = formObj[culturalTrainingEmployeeHomeTypeInd];          
  //       }
  //       else {
  //         this.param.isBenefitChecked = false;
  //         this.param.isEmployeeTypeChecked = false;
  //         this.param.isHomeOwnerChecked = false;
  //       }        

  //       return this;
  // }

}
