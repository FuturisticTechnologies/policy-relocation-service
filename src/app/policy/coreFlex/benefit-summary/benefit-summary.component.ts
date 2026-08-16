import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonConstants } from '@app/core/commonConstants/constants';
import { Subscription } from 'rxjs/Subscription';
import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';
import { Validators, FormGroup, FormBuilder } from '@angular/forms';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import Swal from "sweetalert2";

@Component({
  selector: 'app-benefit-summary',
  templateUrl: './benefit-summary.component.html',
  styleUrls: ['./benefit-summary.component.css']
})
export class BenefitSummaryComponent  implements OnInit  {
  allBenefitSummary;
  benefitId;
  companyId;
  routeSub$: Subscription;
  menu$: Subscription;
  constructor(
    public router: Router,
    public policyService: PolicyService,
    public navigationService: NavigationService,
    private activateRoute: ActivatedRoute,
    public commonService: CommonService,
    private ngxService: NgxUiLoaderService
  ) {
   
  }
  ngOnInit(): void {
    this.getBenefitSummary()
    this.getRouteParams();
    this.getBenefitMenus();
  }

   /**
    * This method is used for getting the querystring id from url and call getPolicyData method
    */
   getRouteParams() {
    this.routeSub$ = this.activateRoute.queryParams.subscribe(params => {
      this.companyId = parseInt(params['id']) | 0;
      this.benefitId = parseInt(params['bid']) | 0;

    });
  }
  /**
   * on page load, get api call and put the result in array
   */
  getBenefitSummary() {
    let apiResponse =
    {
      "data": [
        {
          "groupCode": "main code",
          "groupDesc": "group description",
          "benefits": [
            {
              "id": 1,
              "benefitCode": "muskan code",
              "benefitDesc": "benefit description",
              "benefitTypeCode": "Flex/Core",
              "points": 14,
              "toolTip": "toolTip description",
              "subBenefits": [
                {
                  "subBenefitCode": "sub benefit code 1",
                  "subBenefitDesc": "sub benefit description"
                },
                {
                  "subBenefitCode": "sub benefit code 2",
                  "subBenefitDesc": "sub benefit description"
                },
                {
                  "subBenefitCode": "sub benefit code 3",
                  "subBenefitDesc": "sub benefit description"
                }
              ]
            }
          ]
        },
        {
          "groupCode": "housing",
          "groupDesc": "group description",
          "benefits": [
            {
              "id": 2,
              "benefitCode": "muskan code",
              "benefitDesc": "benefit description",
              "benefitTypeCode": "Flex/Core",
              "points": 14,
              "toolTip": "toolTip description",
              "subBenefits": [
                {
                  "subBenefitCode": "sub benefit code 1",
                  "subBenefitDesc": "sub benefit description"
                },
                {
                  "subBenefitCode": "sub benefit code 2",
                  "subBenefitDesc": "sub benefit description"
                },
                {
                  "subBenefitCode": "sub benefit code 3",
                  "subBenefitDesc": "sub benefit description"
                }
              ]
            }
          ]
        }
        
      ]
    }
    this.allBenefitSummary = apiResponse.data
    console.log('the',this.allBenefitSummary ,this.allBenefitSummary[0].benefits)

  }

  /**
   * navigate To policy sub benefit screen
   */
  subBenefitNavigate(){
    
  }

  /**
   * on next button click function
   */
  onNextClick(){
    this.router.navigate(['/policy/coreflex/edit/customBundle'], { queryParams: {  bid: this.benefitId } });
              
  }

  /**
   * on exit button click function
   */
  exit() {
    Swal.fire(this.commonService.confirmAlert(CommonConstants.Message.ExitMsg, "Policy Benefit App")).then((result) => {
      if (result.value) {
        this.router.navigate(['/viewPolicy']);
      }
    });
  }
  getBenefitMenus() {
    this.menu$ = this.navigationService.getBenefitsMenu(this.benefitId).subscribe(response => {

      this.navigationService.setRawMenuList(response.data.policyBenefitMenuResponseObjectList);
      this.navigationService.setNavigationInfo(response.data.policyBenefitMenuResponseObjectList);
    })
  }

  /**
   *  back button function for navigating to previous URL
   */
  back() {
    this.router.navigate(['/policy/coreflex/edit/policySetup'], { queryParams: { id: this.companyId, bid: this.benefitId } });
       
  }

}
