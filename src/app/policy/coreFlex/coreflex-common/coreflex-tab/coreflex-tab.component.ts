import { Component, Input, OnInit, Output, EventEmitter, OnDestroy, OnChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonService } from '@app/core/commonServices/common.service';
import { BaseComponent } from '@app/policy';
import { TabFactory } from '@app/policy/classes';
import { NavigationService, PolicyService } from '@app/policy/services';
import { Subject, Subscription } from 'rxjs';

enum fields {
  benefitName = 'benefitName',
  multiAddInd = 'multiAddInd',
  shortDesc = 'shortDesc',
  longDesc = 'longDesc',
  benefitCode = 'benefitCode',
  type = 'flex'
}

@Component({
  selector: 'app-coreflex-tab',
  templateUrl: './coreflex-tab.component.html',
  styleUrls: ['./coreflex-tab.component.css']
})
export class CoreflexTabComponent extends BaseComponent implements OnInit, OnDestroy, OnChanges {

  // variable decleration
  formObj;
  isNext = false;
  formFields = [];
  CoreflexBenefitType : string;

  @Input() benefitType: string;
  @Input() notified: Subject<boolean>;
  @Input() factoryObj: TabFactory;
  @Input() parentForm: any;

  @Output() onSaveSubmitClick = new EventEmitter<any>();

  // alias of enum to use in html
  formConst = fields

  //subscription
  notifyDestroy$: Subscription;
  policyBenefitType$: Subscription;

  constructor(public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService) {
    super(router, fb, policyService, navigationService);
  }

  ngOnInit(): void {
    this.formFields = [
      { id: 'benefitDisplayName', label: 'Benefit Display Name', desc: fields.benefitName },
      { id: 'multiAddInd', label: 'Benefit can be select more then one', desc: fields.multiAddInd },
      { id: 'customShortDesc', label: 'Allowance / Amount Message', desc: fields.shortDesc },
      { id: 'customLongDesc', label: 'Benefit long Description', desc: fields.longDesc },
      { id: 'benefitTypeCode', label: 'Benefit Type', desc: fields.benefitCode },
    ]
    this.createMainForm();
    this.getFlexBenefitType();
    //Set Tab Data


    // send child form data from child to parent form.
    if (this.notified) {
      this.notifyDestroy$ = this.notified.subscribe(v => {
        this.isNext = true;
        this.factoryObj.formValid = this.formObj.valid;
        if (this.formObj.valid) {
          this.onSaveSubmitClick.emit(this.formObj.value);
        }
        else if (this.formObj.invalid) {
          this.factoryObj.setInvalidTabsCoreFlex(this.benefitType, this.formObj);
        }
      });
    }
  }

  getFlexBenefitType() {
    this.policyBenefitType$ = this.policyService.getFlexBenefitType().subscribe(data => {
      if (data) {
        if(this.CoreflexBenefitType !=  data){
          this.CoreflexBenefitType = data;
          if (this.CoreflexBenefitType == 'both') {
            this.formObj.patchValue({ ['benefitDisplayName']: '', ['multiAddInd']: false, ['customShortDesc']: '', ['customLongDesc']: '', ['benefitTypeCode']: this.benefitType.toUpperCase() });
          } else
            this.formObj.patchValue({ ['benefitDisplayName']: '', ['multiAddInd']: false, ['customShortDesc']: '', ['customLongDesc']: '', ['benefitTypeCode']: this.CoreflexBenefitType.toUpperCase() });
            this.setFormData();
          }
      }
    });
  }

  // create form
  createMainForm() {
    this.formObj = this.fb.group({});
    let group = {}
    this.formFields.forEach((element, index) => {
      // make require validation for this field
      if (fields.multiAddInd == element.desc) {
        group[element.id] = new FormControl(false, []);
      } else if (fields.benefitCode == element.desc && this.CoreflexBenefitType != 'both') {
        group[element.id] = new FormControl(this.CoreflexBenefitType, [Validators.required]);
      } else if (fields.benefitCode == element.desc && this.CoreflexBenefitType == 'both') {
        group[element.id] = new FormControl(this.benefitType, [Validators.required]);
      } else group[element.id] = new FormControl('', [Validators.required]);
    });
    this.formObj = new FormGroup(group);
  }

  ngOnDestroy(): void {
    if (this.notifyDestroy$)
      this.notifyDestroy$.unsubscribe();
    if (this.policyBenefitType$)
      this.policyBenefitType$.unsubscribe();
  }

  setFormData(){
    if(this.factoryObj && this.parentForm){
      let formData =[];

      if(this.parentForm.core && this.parentForm.flex){
        formData.push(this.parentForm.core);
        formData.push(this.parentForm.flex)
      }else{
        let temp ={data: this.parentForm}
        formData.push(temp)
      }
      if(this.formObj)
      this.setTabFormData(this.formObj, formData, '', this.benefitType.toUpperCase());
    }
  }



  ngOnChanges(){
    this.setFormData();
  }
}
