import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormControl } from '@angular/forms';
import { FormGroup } from '@angular/forms';
import { CommonConstants } from '@app/core/commonConstants/constants';

// Service Import
import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { BaseComponent } from '@app/policy/base/base.component';
import { Subscription } from 'rxjs';
import Swal from "sweetalert2";
import { data } from 'jquery';
import { PolicyBenefitCategoryService } from '@app/policy/policy-benefit-category/policy-benefit-category.service';

@Component({
  selector: 'app-coreflex-policy-benefits',
  templateUrl: './coreflex-policy-benefits.component.html',
  styleUrls: ['./coreflex-policy-benefits.component.css']
})

export class CoreflexPolicyBenefitsComponent extends BaseComponent implements OnInit {

  formObj;
  isChecked: boolean = false;
  isShowMore = true
  policyInfo: any;
  requestObj = {};
  policyBenefitsConfigData = {};

  // Subscription
  save$: Subscription;
  get$: Subscription;
  policies$: Subscription;
  config$: Subscription;
  menu$: Subscription;
  routeSub$: Subscription;
  update$: Subscription;
  policyBenefit$: Subscription;


  // Dummy Navigation Obj
  policyBenefitCategoryObject = {};

  formControl: any;


  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private policyBenefitCategoryService: PolicyBenefitCategoryService,
    private ngxService: NgxUiLoaderService,
    private activateRoute: ActivatedRoute) {
    super(router, fb, policyService, navigationService);
  }

  ngOnInit(): void {
    this.createMainForm();
    this.getRouteParams();
    this.getPolicyData();
  }

  // create benefit form 
  createMainForm() {

    this.ngxService.start();
    this.policyBenefit$ = this.policyService.getPolicyBenefitsGroups().subscribe(response => {
      this.ngxService.stop();
      this.formControl = response.data;
      this.navigationService.coreFlexNavigationOrder=[];
      this.formObj = this.fb.group({});
      let group = {}
      group["checkAll"] = new FormControl('');
      this.formControl.forEach(element => {
        if (element.groupCode.toUpperCase() == "HOUSING") {
          this.setGroupIconsAndClass(element, "housingTopCardBorder", "housingCardBorder", "home");
        }
        else if (element.groupCode.toUpperCase() == "MOVING") {
          this.setGroupIconsAndClass(element, "movingTopCardBorder", "movingCardBorder", "local_shipping");
        }
        else if (element.groupCode.toUpperCase() == "SETTLING") {
          this.setGroupIconsAndClass(element, "settingInTopCardBorder", "settingInCardBorder", "free_breakfast");
        }
        else if (element.groupCode.toUpperCase() == "LIFESTYL") {
          this.setGroupIconsAndClass(element, "lifeStyleTopCardBorder", "lifeStyleCardBorder", "deck");
        }
        else {
          this.setGroupIconsAndClass(element, "lifeStyleTopCardBorder", "lifeStyleCardBorder", "card_giftcard");
        }
        element.benefits.forEach(x => {
          this.navigationService.coreFlexNavigationOrder.push(x.benefitCode);
          x["BenefitIndicator"] = CommonConstants.BenefitIndicator[x.benefitCode.toUpperCase()];
          group[CommonConstants.BenefitIndicator[x.benefitCode.toUpperCase()]] = new FormControl(false, []);
        });
      });
      this.formObj = new FormGroup(group);

      this.getPolicyBenefitsConfigInfo();
      this.getPolicyInfo();

      this.formObj.disable();
      this.formObj.controls["finalMoveBenefitInd"].enable();
      this.formObj.controls["preAcceptanceBenefitInd"].enable();
      this.formObj.controls["checkAll"].enable();
      

    });

   
  }

  setGroupIconsAndClass(element: any, ClassName, InternalClassName, Icon) {
    element["ClassName"] = "row cardTop " + ClassName;
    element["InternalClassName"] = "row cstmCards " + InternalClassName;
    element["Icon"] = Icon,
      element["isShowMore"] = true;
  }

  // select all benefits function
  selectAllBenefit(event) {
    this.isChecked = event.checked;
    if (this.isChecked) {
      // for (const field in this.formObj.controls) {
      //   this.formObj.get(field).patchValue(true);
      // }
      this.formObj.controls["finalMoveBenefitInd"].setValue(true);
      this.formObj.controls["preAcceptanceBenefitInd"].setValue(true);
      this.formObj.markAsTouched();
    } else {
      // for (const field in this.formObj.controls) {
      //   this.formObj.get(field).patchValue(false);
      // }
      this.formObj.controls["finalMoveBenefitInd"].setValue(false);
      this.formObj.controls["preAcceptanceBenefitInd"].setValue(false);
    }
  }

  getCoreflexBenefits(benefits) {
    return benefits.filter(x => x.flexInd == 'Y');

  }

  getPolicyBenefitsConfigInfo() {
    this.config$ = this.policyService.getPolicyBenefitsConfig().subscribe(data => {
      this.policyBenefitsConfigData = data;

      if (data) {
        this.formObj.patchValue(data);
        this.formObj.markAsTouched();

      }
    });
  }

  // show more & show less benefits
  showMore(data) {
    this.formControl.forEach(element => {
      if (element.groupDesc == data.groupDesc)
        element["isShowMore"] = !element["isShowMore"];
    });
  }

  isBenefitsSelected(): boolean {
    let ret = false;

    for (const field in this.formObj.controls) {
      const value = this.formObj.get(field).value;

      if (value) {
        ret = true;
      }
    }

    return ret;
  }


  getRouteParams() {
    this.routeSub$ = this.activateRoute.queryParams.subscribe(params => {
      this.companyId = parseInt(params['id']) | 0;
      this.benefitId = parseInt(params['bid']) | 0;

      //this.getBenefitMenus();
    });
  }

  // save & continue the flow
  SaveNcontinue() {
    let currentEmp = JSON.parse(sessionStorage.getItem('user'));
    if (!this.isBenefitsSelected()) {
      this.commonService.errorAlert(CommonConstants.Message.RequiredAtLeastOneBenefit);
    }
    else {
      //this.convertCheckBoxesValue();
      //this.cleanData();
      const payload = {
        ...this.policyBenefitsConfigData,
        ...this.formObj.value
      }
      payload["updatedBy"] = currentEmp.empId;

      let IsNewPolicy = this.commonService.getItemFromMemory(CommonConstants.StorageKey.IsNewPolicy);

      this.ngxService.start();
      if (IsNewPolicy) {
        this.getRouteParams();

        this.save$ = this.policyBenefitCategoryService.updateBenefitsConfig(this.companyId, this.benefitId, payload).subscribe({
          next: (response: any) => {
            if (response && response.data) {
              this.getPolicyData();
              this.getBenefitMenus();

              this.ngxService.stop();
              //super.next();
            }
          },
          error: error => {
            console.error('There was an error!', error);
          }
        });
      }
      else {
        this.getRouteParams();
        this.update$ = this.policyBenefitCategoryService.updateBenefitsConfig(this.companyId, this.benefitId, payload).subscribe({
          next: (response: any) => {
            if (response && response.data) {
              this.getPolicyData();
              this.getBenefitMenus();

              this.ngxService.stop();
               //super.next();
            }
          },
          error: error => {
            console.error('There was an error!', error);
          }
        });
      }

    }

  }

  getBenefitMenus() {
    this.menu$ = this.navigationService.getBenefitsMenu(this.benefitId).subscribe(response => {
      this.ngxService.stop();
      this.policyBenefitCategoryObject = response.data.policyBenefitMenuResponseObjectList;

      this.navigationService.setRawMenuList(this.policyBenefitCategoryObject);
      this.setNavigation();
    })
  }

  // Get Data from Service Endpoint
  getPolicyData() {
    this.get$ = this.policyBenefitCategoryService.getBenefitsConfig(this.companyId, this.benefitId).subscribe(response => {
      if (response && response.data) {
        this.policyService.setPolicyBenefitsConfig(response.data);
        this.commonService.removeItem(CommonConstants.StorageKey.IsNewPolicy);

       
        //this.getBenefitMenus();
      }
    });
  }
  // // Get Data from Service Endpoint
  // getPolicyData() {
  //   this.get$ = this.policyService.getPolicy(this.companyId,this.benefitId).subscribe(response => {
  //     this.ngxService.stop();
  //     this.policyService.setPolicyInfo(response);
  //     this.commonService.removeItem(CommonConstants.StorageKey.IsNewPolicy);
  //     if (response && response.policyBenefitCategoryObject)
  //       this.policyBenefitCategoryObject = response.policyBenefitCategoryObject;

  //     this.setNavigation();
  //   });
  // }

  // navigation 
  setNavigation() {
    this.navigationService.setNavigationInfo(this.policyBenefitCategoryObject);
    super.next();
    // this.router.navigate(['/policy/edit/' + this.navigationService.nextRoute(this.router.url)]);
    //super.coreflexNext();
  }

  // clean policyinfo variable
  cleanData() {
    //let DeleteAllBenefits = this.commonService.getItemFromMemory(CommonConstants.StorageKey.DeleteAllBenefits);
    this.policyInfo = {};
    //  if(DeleteAllBenefits) {
    this.policyInfo['compensationService'] = null;
    this.policyInfo['duplicateHousing'] = null;
    this.policyInfo['finalMove'] = null;
    this.policyInfo['homeLeave'] = null;
    this.policyInfo['homePurchase'] = null;
    this.policyInfo['homeSale'] = null;
    this.policyInfo['houseHuntingTrip'] = null;
    this.policyInfo['immigration'] = null;
    this.policyInfo['languageTraining'] = null;
    this.policyInfo['culturalTraining'] = null;
    this.policyInfo['oneTimePayment'] = null;
    this.policyInfo['ongoingPayment'] = null;
    this.policyInfo['propertyManagement'] = null;
    this.policyInfo['assignmentHousingCompSpons'] = null;
    this.policyInfo['tempLiving'] = null;
    this.policyInfo['houseHoldGoods'] = null;
    this.policyInfo['usRentalAssistance'] = null;
    this.policyInfo['preAcceptanceService'] = null;
    this.policyInfo['destinationServices'] = null;
    //}
  }

  // get policy information
  getPolicyInfo() {
    /*this.policies$ = this.policyService.getPolicyInfo().subscribe(data => {
       this.policyInfo = data;    
         if (data) { 
           //this.companyId = data.corporationPolicyId;
           this.formObj.patchValue(data);
           
           if(!(Object.keys(this.formObj.controls).filter(x=>x!="checkAll").some((k) => this.formObj.controls[k].value==false)))
            {
              this.formObj.get("checkAll").setValue(true);
            }
         }
     });*/

    this.policies$ = this.policyService.getPolicy(this.companyId, this.benefitId).subscribe(response => {
      this.policyInfo = response;
      if (response) {
        //this.companyId = data.corporationPolicyId;
        this.formObj.patchValue(response);

        if (!(Object.keys(this.formObj.controls).filter(x => x != "checkAll").some((k) => this.formObj.controls[k].value == false))) {
          this.formObj.get("checkAll").setValue(true);
        }
      }
    });
  }

  // add all the selected sub benefits in the object.
  convertCheckBoxesValue() {
    for (const field in this.formObj.controls) {
      const value = this.formObj.get(field).value;

      if (value) {
        this.requestObj[field] = true;
      }
    }
  }

  // exit the flow
  exit() {
    Swal.fire(this.commonService.confirmAlert(CommonConstants.Message.ExitMsg, "Policy Benefit App")).then((result) => {
      if (result.value) {
        this.router.navigate(['/viewPolicy']);
      }
    });
  }

  // back to the previous page
  back() {
    this.router.navigateByUrl(`/policy/coreflex/edit/policySetup?id=${this.companyId}&bid=${this.benefitId}`);
  }

  ngOnDestroy(): void {
    if (this.get$)
      this.get$.unsubscribe();

    if (this.save$)
      this.save$.unsubscribe();

    if (this.policies$)
      this.policies$.unsubscribe();

    if (this.policyBenefit$)
      this.policyBenefit$.unsubscribe();

    if (this.config$)
      this.config$.unsubscribe();
  }


}


