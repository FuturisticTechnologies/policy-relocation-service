import { Component, OnInit } from '@angular/core';
import { CommonService } from '@app/core/commonServices/common.service';
import Swal from "sweetalert2";
import { CommonConstants } from '@app/core/commonConstants/constants';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { PolicyService, NavigationService } from '@app/policy/services';
import { NgxUiLoaderService } from 'ngx-ui-loader';

@Component({
  selector: 'app-custom-bundle',
  templateUrl: './custom-bundle.component.html',
  styleUrls: ['./custom-bundle.component.css']
})
export class CustomBundleComponent implements OnInit {

  public isShow: boolean = false;
  public companyId;  
  public benefitId;
  maxChars = 72;
  role = '';
  chars = 0;
  allBundles;
  routeSub$: Subscription;
  config$: Subscription;

  constructor(
    private commonService: CommonService,
    public router: Router,
    private activateRoute: ActivatedRoute, 
    public policyService: PolicyService,
    private ngxService: NgxUiLoaderService
    ) { }

  ngOnInit(): void {
    this.getCustomBundles();
    this.getRouteParams();
  }

  // This method is used for getting the querystring id from url and call getPolicyData method
  getRouteParams() {
    this.routeSub$ = this.activateRoute.queryParams.subscribe(params => {
      this.companyId = parseInt(params['id']) | 0;
      this.benefitId = parseInt(params['bid']) | 0;

    });
  }
  /**
   *get custom bundle api call to load bundles if exist
   */

  getCustomBundles() {
    this.ngxService.start();

    this.config$ = this.policyService.getCustomBundle(20).subscribe(apiResponse => {

      this.allBundles = apiResponse.data ? apiResponse.data : [];

      this.ngxService.stop();

    })
  }

  /**
   *  function to remove bundle from all bundles on delete icon click
   * @param bundleId 
   */
   removeBundle(bundleId: number) {
    this.ngxService.start();
    this.policyService.deleteCustomBundle(this.benefitId,bundleId).subscribe((res) => {
      if(res) {
        this.getCustomBundles();
        this.ngxService.stop();
      }
    });
   
  }
  /**
   * on back button click user should navigate to policy benefits screen
   */
  back() {
    this.router.navigateByUrl(`/policy/coreflex/edit/policybenefits?id=${this.companyId}&bid=${this.benefitId}`);
  }

  /**
   * on next button click success message should be displayed
   */
  submitClick() {
    this.commonService.successAlert(CommonConstants.Message.SavePolicy)

  }

  /**
   * on exit button click function where user will log out and redirect to login policy screen
   */
  exit() {
    Swal.fire(this.commonService.confirmAlert(CommonConstants.Message.ExitMsg, "Policy Benefit App")).then((result) => {
      if (result.value) {
        this.router.navigate(['/viewPolicy']);
      }
    });
  }
  onKey(): void {

  }

  onValueChanged(): void {
    this.isShow = true

  }

  onKeyupEvent(boxInput: HTMLInputElement) {
    let length = boxInput.value.length; //this will have the length of the text entered in the input box
    console.log(length);
  }

}
