import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonService } from '@app/core/commonServices/common.service';
import { NavigationService, PolicyService } from '@app/policy/services';

@Component({
  selector: 'app-other-benefits',
  templateUrl: './other-benefits.component.html',
  styleUrls: ['./other-benefits.component.css']
})
export class OtherBenefitsComponent implements OnInit {

  formObj;
  PaidByList = [{ name: 'Client', value: 'Client' }];
  ShowAction: any[] = [];
  isNext = false;

  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService) { }

  ngOnInit(): void {
    this.formObj = this.fb.group({
      otherBenefits: this.fb.array([]),
      pointValue: ''
    });
    this.addOtherBenefit();
  }

  getOtherBenefits(): FormArray {
    return this.formObj.get("otherBenefits") as FormArray
  }

  addOtherBenefit() {
    console.log(this.getOtherBenefits());
    this.getOtherBenefits().push(this.otherBenefit());
  }


  removeOtherBenefit(i: number) {
    this.ShowAction.splice(i, 1);
    this.ShowAction.forEach(x => {
      x.index = x.index - 1;
    })
    this.getOtherBenefits().removeAt(i);
  }

  otherBenefit(): FormGroup {
    return this.fb.group({
      BenefitDisplayName: ['', Validators.required],
      GrossedUp: ['', Validators.required],
      ReimbursedBy: ['', Validators.required],
      BenefitDetails: ['', Validators.required]

    })
  }

  ToggleDeleteConfirmation(index) {

    if (this.ShowAction.filter(x => x.index == index).length < 1) {
      this.ShowAction.push({ index: index, value: false });
    }

    if (this.ShowAction.filter(x => x.index == index).length > 0) {
      var a = this.ShowAction.filter(x => x.index == index)[0].value;
      var b = !a;
      this.ShowAction.filter(x => x.index == index)[0].value = b;
      //this.ShowAction.filter(x => x.index == index)[0].value=!this.ShowAction.filter(x => x.index == index)[0].value;
    }
  }

  showActions(index) {
    if (this.ShowAction.filter(x => x.index == index).length < 1) {
      this.ShowAction.push({ index: index, value: false });
    }
    return this.ShowAction.filter(x => x.index == index)[0].value;
  }

  getBenefitName(benefitFormGroup) {
    const benefitName = benefitFormGroup.get('BenefitDisplayName').value;
    const str2 = benefitName.charAt(0).toUpperCase() + benefitName.slice(1);
    return str2;
  }

}
