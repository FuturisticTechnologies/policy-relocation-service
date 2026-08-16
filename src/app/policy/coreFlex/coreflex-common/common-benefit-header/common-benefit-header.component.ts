import { AfterViewInit, Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonService } from '@app/core/commonServices/common.service';
import { BaseComponent } from '@app/policy';
import { NavigationService, PolicyService } from '@app/policy/services';
import { Subject, Subscription } from 'rxjs';
import { timeout } from 'rxjs-compat/operator/timeout';

enum constServiceType {
  core = 'core',
  flex = 'flex',
  both = 'both'
}

@Component({
  selector: 'app-common-benefit-header',
  templateUrl: './common-benefit-header.component.html',
  styleUrls: ['./common-benefit-header.component.css']
})
export class CommonBenefitHeaderComponent extends BaseComponent implements OnInit, OnDestroy {

  dotNavigationData = [];
  navigationList: [];
  pageIndex = 0;
  commonHeading = '';
  selectedBenefit: any;
  companyId = 0;
  menuObject: any;

  @Input() TabIndex: number;
  @Input() benefitType: string;
  @Input() notified: Subject<boolean>;
  @Input() parentForm: any;
  @Output() onSaveSubmitClick = new EventEmitter<any>();


  //subscription
  notifyDestroy$: Subscription;
  menu$: Subscription;
  navigation$: Subscription;
  routeSub$: Subscription;
  selectedTabChange$: Subscription;

  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private activateRoute: ActivatedRoute) {
    super(router, fb, policyService, navigationService);
  }

  ngOnInit(): void {
    this.formObj = this.fb.group({
      flexPoints: [],
    });
    // set the array for all the sub benefit available in the page.
    this.getRouteParams();
    this.getSubBenefitList();
    //this.selectService(null);
    if ((this.benefitType == constServiceType.core) || (this.benefitType == constServiceType.flex) || (this.benefitType == constServiceType.both))
      document.getElementById(this.benefitType).click();
    else
      this.selectService(null);

    // send child form data from child to parent form.
    if (this.notified) {
      this.notifyDestroy$ = this.notified.subscribe(v => {
        this.isNext = true;
        if (this.formObj.valid) {
          this.onSaveSubmitClick.emit(this.formObj.value);
        }
        //else if (this.formObj.invalid) {
        //this.factoryObj.setInvalidTabsCoreFlex(this.benefitType, this.formObj);
        // }
      });
    }

    this.selectedTabChange$ = this.policyService.getFlexBenefitType().subscribe(data => {
      this.selectService(data, true);
    });

  }


  // setting the dot navigation based on current page
  setDot() {
    this.navigation$ = this.navigationService.getNavigationInfo().subscribe(data => {
      this.navigationList = data;
      this.dotNavigationData = [];

      if (this.navigationList) {
        this.navigationList.forEach(menu => {
          let menuObj = this.menuObject.find(m => m['benefitCode'] === menu);

          if (menuObj) {
            menuObj.policyid = this.companyId;
            menuObj.bid = this.benefitId;
            menuObj.sbid = this.getBenefitId(menuObj['benefitCode']);
            this.dotNavigationData.push(menuObj)
          }
        });
      }
      this.getIndex();
    });
  }

  getBenefitId(routerName) {
    return this.navigationService.getBenefitId(routerName);
  }

  getRouteParams() {
    this.routeSub$ = this.activateRoute.queryParams.subscribe(params => {
      this.companyId = parseInt(params['id']) | 0;
      this.benefitId = parseInt(params['bid']) | 0;
    });
  }

  getIndex() {
    let endUrl = this.router.url.substring(this.router.url.lastIndexOf("/") + 1, this.router.url.length)
    endUrl = endUrl.split("?")[0];

    this.dotNavigationData.forEach((data, index) => {
      if (data.benefitCode == endUrl) {
        this.pageIndex = index;
        this.commonHeading = data.benefitDesc;
      }
    });
  }

  getSubBenefitList() {
    this.menu$ = this.navigationService.getRawMenuList().subscribe(data => {
      this.menuObject = data;
      this.setDot();
    });
  }

  next() {
    //super.coreflexNext();
  }

  back() {
    //super.coreflexBack();
  }

  // load the tab component after selecting the services ('core', 'flex' and 'both' type)
  selectService(data: any, flag? : boolean) {
    this.selectedBenefit = data ? data : constServiceType.flex;
    if(!flag)
    this.policyService.setFlexBenefitType(this.selectedBenefit);
    this.formObj.get('flexPoints').patchValue(null);

    if (this.selectedBenefit == constServiceType.core) {
      this.setFormValidator('flexPoints', null);
      this.formObj.get('flexPoints').updateValueAndValidity();
    }
    else {
      this.formObj.get('flexPoints').setValidators([Validators.required, Validators.min(0.50), Validators.max(999.50)]);
      this.formObj.get('flexPoints').updateValueAndValidity();
    }

  }

  ngOnDestroy(): void {

    this.navigationList = [];

    if (this.navigation$)
      this.navigation$.unsubscribe();

    if (this.menu$)
      this.menu$.unsubscribe();

    if (this.routeSub$)
      this.routeSub$.unsubscribe();
      
    if (this.selectedTabChange$)
      this.selectedTabChange$.unsubscribe();
  }

  flexPointsChange(controlName) {
    if (controlName == 'flexPoints') {
      let valueToRound = this.formObj.controls.flexPoints.value;
      let step = 0.5;
      this.formObj.controls.flexPoints.setValue(Math.round(valueToRound / step) * step);
    }
  }

  ngOnChanges() {
    if (this.parentForm) {
      if (this.parentForm.core && this.parentForm.flex && this.parentForm.flex.data.flexPoints)
        this.formObj.get('flexPoints').patchValue(this.parentForm.flex.data.flexPoints);
      else{
      if(this.parentForm.flexPoints)
        this.formObj.get('flexPoints').patchValue(this.parentForm.flexPoints);
      }
    }
  }

}

