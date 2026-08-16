import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs/Subscription';
import { BaseComponent } from '@app/policy/base/base.component';

// Service Import
import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';
import { CommonConstants } from '@app/core/commonConstants/constants';
import Swal from "sweetalert2";

@Component({
  selector: 'app-policy-header',
  templateUrl: './policy-header.component.html',
  styleUrls: ['./policy-header.component.css']
})
export class PolicyHeaderComponent extends BaseComponent implements OnInit {

  // Subscription
  policyDataSub$: Subscription;

  // Constructor
  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public navigationService: NavigationService,
    public commonService: CommonService) {

    super(router, fb, policyService, navigationService);
  }

  ngOnInit(): void {
    this.createMainForm();
    this.getData();
  }

  // This method is used to create Reactive Form.
  createMainForm() {
    this.formObj = this.fb.group({
      corporationPolicyId: [],
      clientName: [''],
      clientId: [''],
      policyName: [],      
      policyTypeCode: [],
      startDate: [],
      employeeTypeCode: [''],
      homeownerTypeCode: ['']
    });
  }

  getData() {
    this.policyDataSub$ = this.policyService.getPolicyInfo().subscribe(data => {  
         
      if (data && data.generalInfo) {
        this.formObj.patchValue(data.generalInfo); //console.log('general info: ', data.generalInfo);
      }
       else if (data) {
        this.formObj.patchValue(data); //console.log('data: ',data);
       }      
    });
  }

  getPolicyType(val: string): string {
    return this.policyService.getPolicyTypeDesc(val);
  }

  getHomeOwnerType(val: string): string {
    return this.policyService.getHomeOwnerTypeDesc(val);
  }

  getEmployeeType(val: string): string {
    return this.policyService.getEmployeeTypeDesc(val);
  }

  getCurrentStep(): number {
    return this.navigationService.getCurrentStep(this.router.url);
  }

  getTotalSteps(): number {
    return this.navigationService.getTotalSteps();
  }

  exit() {    
    Swal.fire(this.commonService.confirmAlert(CommonConstants.Message.ExitMsg, "Policy Benefit App")).then((result) => {
      if (result.value) {
        this.router.navigate(['/viewPolicy']);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.policyDataSub$) {
      this.policyDataSub$.unsubscribe();
    }
  }

}
