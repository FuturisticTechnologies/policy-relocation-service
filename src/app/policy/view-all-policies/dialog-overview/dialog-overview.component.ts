import { Component, Inject, OnInit, OnDestroy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Subject, Subscription } from 'rxjs';
import { PolicyService, NavigationService } from '@app/policy/services';
import { BaseComponent } from '@app/policy/base/base.component';
import { CommonService } from '@app/core/commonServices/common.service';
import { CommonConstants } from '@app/core/commonConstants/constants';
import { NgxUiLoaderService } from 'ngx-ui-loader';
// Service Import
import { DialogData } from '@app/policy';

@Component({
  selector: 'app-dialog-overview',
  templateUrl: './dialog-overview.component.html',
  styleUrls: ['./dialog-overview.component.css']
})
export class DialogOverviewComponent extends BaseComponent implements OnInit, OnDestroy {
  public refClientId: any;
  policyList = [];

  fromCorporationPolicyId: string;
  toCorporationPolicyId: string;
  policyClonable: boolean;

  // Subscriptions
  policies$: Subscription;
  clonePolicy$: Subscription;

  constructor(
    public dialogRef: MatDialogRef<DialogOverviewComponent>,
    public policyService: PolicyService,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public router: Router,
    public fb: FormBuilder,    
    public navigationService: NavigationService,
    public commonService: CommonService,
    private ngxService: NgxUiLoaderService) {
    
      super(router, fb, policyService, navigationService);
  }

  ngOnInit(): void {
    this.fromCorporationPolicyId = this.data.fromCorporationPolicyId;
    this.createMainForm(); 
    this.getPolicies(this.data.clientId, this.fromCorporationPolicyId);   
  }

    // This method is used to create Reactive Form.
    createMainForm() {
      this.formObj = this.fb.group( {        
        toCorporationPolicyId: [null, Validators.required] 
      });
    } 

  getPolicies(companyId, fromCorporationPolicyId) {
    if (companyId) {
      this.ngxService.start();
      this.policies$ = this.policyService.getPolicyList(companyId).subscribe(response => {
        //let data = response;
        this.ngxService.stop();
        if(response) {
          let data = response.filter(function(obj) {
            return obj.corporationPolicyId != parseInt(fromCorporationPolicyId);
          });

          for (let item in data) {
            data[item].bindName = data[item].policyDescription + " (# " + data[item].corporationPolicyId + ")";
          }
          this.policyList = data;
        }
        else {
          this.policyList = null;
        }        
      });
    }
  }

  continue() {
    this.isNext = true;
    if(this.formObj.valid) {
      this.clonePolicy();
    }
    else {
      this.commonService.errorAlert(CommonConstants.Message.RequiredMissing);
    }
  }

  onPolicyChange(selectedObj) {
    console.log(selectedObj);
    this.policyClonable = selectedObj.policyClonable;
  }

  clonePolicy() {
    this.toCorporationPolicyId = this.formObj.get('toCorporationPolicyId').value;

    if(!this.policyClonable) {
      this.commonService.errorAlert(CommonConstants.Message.PolicyClone);
      return false;
    } else {
      this.ngxService.start();
      this.policies$ = this.policyService.getClonePolicy(this.fromCorporationPolicyId, this.toCorporationPolicyId).subscribe(response => {
        this.ngxService.stop();
        if(response) {
          this.dialogRef.close();
          this.commonService.removeItem(CommonConstants.StorageKey.IsNewPolicy);
          this.router.navigate(['/policy/edit/generalinfo'], { queryParams: { 'id': this.toCorporationPolicyId, 'from':this.fromCorporationPolicyId } });
        }
      });
    }
  }

  ngOnDestroy() {
    if (this.policies$) {
      this.policies$.unsubscribe();
    }
  }

}
