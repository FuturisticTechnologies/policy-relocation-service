import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonConstants } from '@app/core/commonConstants/constants';
import { CommonService } from '@app/core/commonServices/common.service';
import { BaseComponent } from '@app/policy';
import { TabFactory } from '@app/policy/classes';
import { NavigationService, PolicyService } from '@app/policy/services';
import { Subject, Subscription } from 'rxjs';
import Swal from "sweetalert2";
import { HttpClient } from '@angular/common/http';
//import { forkJoin } from 'rxjs/observable/forkJoin';
import { forkJoin } from 'rxjs';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { PreAcceptanceService } from '@app/policy/pre-acceptance/pre-acceptance.service';
import { mergeMap, retry } from 'rxjs/operators';

// enum for created field JSON Array
enum tabName {
  tripRentalCar = 0,
  tripTransportation = 1,
  tripLodging = 2,
  tripMeals = 3,
  tripRentalCarFlex = 4,
  tripTransportationFlex = 5,
  tripLodgingFlex = 6,
  tripMealsFlex = 7,
}

@Component({
  selector: 'app-flex-pre-acceptance',
  templateUrl: './flex-pre-acceptance.component.html',
  styleUrls: ['./flex-pre-acceptance.component.css']
})
export class FlexPreAcceptanceComponent extends BaseComponent implements OnInit, OnDestroy {

  // Variables Declaration
  policyInfo: any;
  serviceType = "flex";
  tripRentalCarList = [];
  transportationFormDataList = [];
  lodgingFormDataList = [];
  mealsFormDataList = [];
  childTabFormData = [];
  tripRentalCarListFlex = [];
  transportationFormDataListFlex = [];
  lodgingFormDataListFlex = [];
  mealsFormDataListFlex = [];
  childTabFormDataFlex = [];
  fields = [];
  parentForm = null;
  pointValue: number;
  TabIndex = 0;
  preAcceptanceId: number = 0;
  flexPreAcceptanceId : number = 0;
  defaultData :any;
  childTabData = [];
  selectedTabType: string;

  // alias of enum to use in html
  constTabName = tabName

  notify: Subject<boolean> = new Subject();

  //const
  actionType = CommonConstants.ActionType;
  coreFlexTab = CommonConstants.CoreFlexBenefitType;
  policyType = { core: "core", flex: "flex", both: "both" };
  chkEnum = CommonConstants.CHKBoxType;


  // Subscription
  policyBenefitType$: Subscription;
  policyDataSub$: Subscription;
  data$: Subscription;
  routeSub$: Subscription;
  preAcceptancedata$: Subscription;
  saveData$: Subscription;
  get$: Subscription;
  menu$: Subscription;

  // Classes
  benefitTabObj: TabFactory;
  tabFactoryObj = {
    tripRentalCar: new TabFactory('tripRentalCar'),
    tripTransportation: new TabFactory('tripTransportation'),
    tripLodging: new TabFactory('tripLodging'),
    tripMeals: new TabFactory('tripMeals'),
    tripRentalCarFlex: new TabFactory('tripRentalCar'),
    tripTransportationFlex: new TabFactory('tripTransportation'),
    tripLodgingFlex: new TabFactory('tripLodging'),
    tripMealsFlex: new TabFactory('tripMeals'),
  }

  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private activateRoute: ActivatedRoute,
    private ngxService: NgxUiLoaderService,
    private preAcceptanceService: PreAcceptanceService,
    public http: HttpClient) {
    super(router, fb, policyService, navigationService);
    this.benefitTabObj = new TabFactory("benefitTabObj");
  }

  ngOnInit(): void {
    this.fields = [{ id: 'rentalCarInd', obj: this.tabFactoryObj.tripRentalCar, label: 'Pre-Acceptance Rental Car', dataList: "preAcceptanceTripRentalCarList", type: 'core' },
    { id: 'transportationInd', obj: this.tabFactoryObj.tripTransportation, label: 'Pre-Acceptance Trip Transportation', dataList: "preAcceptanceTransportationList", type: 'core' },
    { id: 'lodgingInd', obj: this.tabFactoryObj.tripLodging, label: 'Pre-Acceptance Trip Lodging', dataList: "preAcceptanceLodgingList", type: 'core' },
    { id: 'mealsInd', obj: this.tabFactoryObj.tripMeals, label: 'Pre-Acceptance Trip Meals', dataList: "preAcceptanceMealsList", type: 'core' },
    { id: 'rentalCarIndFlex', obj: this.tabFactoryObj.tripRentalCarFlex, label: 'Pre-Acceptance Rental Car', dataList: "preAcceptanceTripRentalCarListFlex", type: 'flex' },
    { id: 'transportationIndFlex', obj: this.tabFactoryObj.tripTransportationFlex, label: 'Pre-Acceptance Trip Transportation', dataList: "preAcceptanceTransportationListFlex", type: 'flex' },
    { id: 'lodgingIndFlex', obj: this.tabFactoryObj.tripLodgingFlex, label: 'Pre-Acceptance Trip Lodging', dataList: "preAcceptanceLodgingListFlex", type: 'flex' },
    { id: 'mealsIndFlex', obj: this.tabFactoryObj.tripMealsFlex, label: 'Pre-Acceptance Trip Meals', dataList: "preAcceptanceMealsListFlex", type: 'flex' },]
    this.createMainForm();
    this.getSelectedTab();
    this.getRouteParams();
  }

  // get function for benefit id , company id & sub benefit id
  getRouteParams() {
    this.routeSub$ = this.activateRoute.queryParams.subscribe(params => {
      this.companyId = parseInt(params['id']) | 0;
      this.benefitId = parseInt(params['bid']) | 0;
      // this.preAcceptanceId = parseInt(params['sbid']) | 0;
      // this.flexPreAcceptanceId = parseInt(params['fbid']) | 0;
    });

    this.policyService.getBenefitDefaultData('PREACCEPTANCE').subscribe((config: any) => {
      if (config) {
        this.defaultData = config;
        this.menu$ = this.navigationService.getRawMenuList().subscribe(data => {

          let routeParameter = data.filter(x => x.benefitCode == "PREACCEPTANCE");
          if (routeParameter && (this.preAcceptanceId < 1 && this.flexPreAcceptanceId < 1)) {
            this.preAcceptanceId = parseInt(routeParameter[0]?.subBenefitId) | 0;
            this.flexPreAcceptanceId = parseInt(routeParameter[0]?.flexBenefitId) | 0;

            if (this.preAcceptanceId > 0 || this.flexPreAcceptanceId > 0) {
              this.getPreAcceptanceInfo();
            } else {
              this.getChildDefaultData(this.defaultData);
            }
          }
          else if (this.preAcceptanceId < 1 && this.flexPreAcceptanceId < 1) {
            this.getChildDefaultData(this.defaultData);
          }
        });
      }
    });

    // this.menu$ = this.navigationService.getRawMenuList().subscribe(data => {
    //   this.policyService.getBenefitDefaultData('FINALMOVE').subscribe((config: any) => {
    //     if (config) {
    //       this.defaultData = config;
    //       let routeParameter = data.filter(x => x.benefitCode == "PREACCEPTANCE");
    //       if(routeParameter && (this.flexPreAcceptanceId < 1 && this.preAcceptanceId < 1)){
    //         this.preAcceptanceId = parseInt(routeParameter[0]?.subBenefitId) | 0;
    //         this.flexPreAcceptanceId = parseInt(routeParameter[0]?.flexBenefitId) | 0;
            
    //         if (this.preAcceptanceId || this.flexPreAcceptanceId)
    //           this.getPreAcceptanceInfo();
    //         else{
    //           this.policyService.getBenefitDefaultData('PREACCEPTANCE').subscribe((data: any) => {
    //             if(data){
    //               this.defaultData = data;
    //               this.getChildDefaultData(this.defaultData);
    //             }
    //           });
    //         }
    //       }
    //       else if(this.preAcceptanceId < 1 && this.flexPreAcceptanceId < 1){
    //         this.getChildDefaultData(this.defaultData);
    //       }
    //     }
    //   });
     
    // });

    //this.getPolicyInfo();
  }

  getChildDefaultData(defaultData){
    if(defaultData){
      let data =[];
      let apiCoreData =[
        {"data" : {
          "benefitDisplayName" : defaultData.data.benefitDesc ? defaultData.data.benefitDesc :'',
          "customShortDesc" : defaultData.data.coreShortDesc ? defaultData.data.coreShortDesc :'',
          "customLongDesc" : defaultData.data.coreLongDesc ? defaultData.data.coreLongDesc :'',
          "benefitTypeCode" : "",
        }},
        {"data" : {
          "benefitDisplayName" : defaultData.data.benefitDesc ? defaultData.data.benefitDesc :'',
          "customShortDesc" : defaultData.data.flexShortDesc ? defaultData.data.flexShortDesc :'',
          "customLongDesc" : defaultData.data.flexLongDesc ? defaultData.data.flexLongDesc :'',
          "benefitTypeCode" : "",
        }},
      ]
      if(this.serviceType == this.policyType.core){
        data.push(apiCoreData[0]);
        this.policyService.setFlexBenefitType(this.policyType.core);
        data[0].data.benefitTypeCode =this.policyType.core.toUpperCase();
        this.parentForm = data[0]['data'];
      }else if(this.serviceType == this.policyType.flex){
        data.push(apiCoreData[1]);
        this.policyService.setFlexBenefitType(this.policyType.flex);
        data[0].data.benefitTypeCode =this.policyType.flex.toUpperCase();
        this.parentForm = data[0]['data'];
      }else if(this.serviceType == this.policyType.both){
        this.policyService.setFlexBenefitType(this.policyType.both);
        data.push(apiCoreData[0]);
        data.push(apiCoreData[1]);
        data[0].data.benefitTypeCode =this.policyType.core.toUpperCase();
        data[1].data.benefitTypeCode =this.policyType.flex.toUpperCase();
        this.parentForm = {[this.policyType.core] : data[0], [this.policyType.flex] :data[1]};
      }
    }
  }

  getAPIData(data) {

    if (data && data.length > 0) {
      if (this.serviceType == this.policyType.both && data.length > 1) {
        if (data[0]['data'].benefitTypeCode == this.policyType.core.toUpperCase()) {
          this.setFormCheckboxData(data[0]['data'], this.policyType.core);
          this.setFormData(data[0]['data'], this.policyType.core);
        }
        if (data[1]['data'].benefitTypeCode == this.policyType.flex.toUpperCase()) {
          this.setFormCheckboxData(data[1]['data'], this.policyType.flex);
          this.setFormData(data[1]['data'], this.policyType.flex);
        }
        this.selectedTabType = this.policyType.both;
        //this.parentForm = {[this.policyType.core]: data[0]['data'],[this.policyType.flex] :data[1]['data']};
        this.parentForm = {[this.policyType.core] : data[0], [this.policyType.flex] :data[1]};
      } else {
       // this.serviceType = data[0]['data'].benefitTypeCode.toLowerCase();
       let prop = data[0]['data'].benefitTypeCode ? data[0]['data'].benefitTypeCode : data[0]['data'].benefitType;
       this.selectedTabType = prop.toLowerCase();
        this.parentForm = data[0]['data'];
        this.setFormCheckboxData(data[0]['data'], this.policyType.core);
        this.setFormData(data[0]['data'], this.policyType.core);
      }
    }
  }

  // get API call for core, flex & both tab
  getPreAcceptanceInfo() {
    let request1 , request2;
    if (this.flexPreAcceptanceId && this.preAcceptanceId){
       request1 = this.preAcceptanceService.getPreAcceptance(this.benefitId, this.preAcceptanceId);
       request2 = this.preAcceptanceService.getPreAcceptance(this.benefitId, this.flexPreAcceptanceId);
      this.policyService.setFlexBenefitType(this.policyType.both);
    }else if (this.preAcceptanceId){
      request1 = this.preAcceptanceService.getPreAcceptance(this.benefitId, this.preAcceptanceId);
      this.policyService.setFlexBenefitType(this.policyType.core);
    }else if (this.flexPreAcceptanceId){
      request1 = this.preAcceptanceService.getPreAcceptance(this.benefitId, this.flexPreAcceptanceId);
      this.policyService.setFlexBenefitType(this.policyType.flex);
    }

 
    const requestArray = [];

    if (this.serviceType == this.policyType.both && this.flexPreAcceptanceId && this.preAcceptanceId) {
      requestArray.push(request1);
      requestArray.push(request2);
    } else {
      requestArray.push(request1);
    }
    this.ngxService.start();
    forkJoin(requestArray).subscribe(results => {
      console.log(results);
      //results = [{"data":{"preAcceptanceBenefitId":259,"candidateSelectionInd":false,"candidateSelectionEmpTypeInd":false,"candidateSelectionHomeTypeInd":false,"tripTransportationEmpTypeInd":false,"tripTransportationHomeTypeInd":false,"tripLodgingEmpTypeInd":false,"tripLodgingHomeTypeInd":false,"tripMealsEmpTypeInd":false,"tripMealsHomeTypeInd":false,"benefitTypeCode":"CORE","benefitCode":"PREACCEPTANCE","rentalCarInd":true,"multiAddInd":false,"customShortDesc":"11","customLongDesc":"11","benefitDisplayName":"11","flexPoints":11,"preAcceptanceCandidateSelectionList":[],"preAcceptanceLodgingList":[],"preAcceptanceMealsList":[],"preAcceptanceTransportationList":[],"preAcceptanceTripRentalCarList":[{"preAcceptanceRentalCarId":181,"numOfDays":11,"classSizeCode":"COMPACT","grossedUpInd":true,"paidByCode":"CLIENT","benefitComment":"11","benefitAuthorizedInd":true}],"createdBy":1849,"createdDate":"2021-10-29T05:18:34"},"message":null,"timestamp":1635499900169},{"data":{"preAcceptanceBenefitId":259,"candidateSelectionInd":false,"candidateSelectionEmpTypeInd":false,"candidateSelectionHomeTypeInd":false,"tripTransportationEmpTypeInd":false,"tripTransportationHomeTypeInd":false,"tripLodgingEmpTypeInd":false,"tripLodgingHomeTypeInd":false,"tripMealsEmpTypeInd":false,"tripMealsHomeTypeInd":false,"benefitTypeCode":"FLEX","benefitCode":"PREACCEPTANCE","rentalCarInd":true,"multiAddInd":false,"customShortDesc":"22","customLongDesc":"22","benefitDisplayName":"22","flexPoints":11,"preAcceptanceCandidateSelectionList":[],"preAcceptanceLodgingList":[],"preAcceptanceMealsList":[],"preAcceptanceTransportationList":[],"preAcceptanceTripRentalCarList":[{"preAcceptanceRentalCarId":181,"numOfDays":22,"classSizeCode":"COMPACT","grossedUpInd":true,"paidByCode":"CLIENT","benefitComment":"22","benefitAuthorizedInd":true}],"createdBy":1849,"createdDate":"2021-10-29T05:18:34"},"message":null,"timestamp":1635499900539}]
      this.ngxService.stop();
      this.childTabData = results;
      let orignaldata = JSON.parse(JSON.stringify(this.childTabData));
      this.getAPIData(orignaldata);
    
    });
  }

  // form checkbox set function call
  setFormCheckboxData(data, type) {
    const createObj = {};
    if (type == this.policyType.core) {

      this.fields.forEach((element, index) => {
        if (data.hasOwnProperty(element.id)) {
          createObj[element.id] = data[element.id];
        }
      });
      this.formObj.patchValue(createObj);

    } else {
      this.fields.forEach((element, index) => {
        if (data.hasOwnProperty(element.id)) {
          createObj[element.id + 'Flex'] = data[element.id];
        }
      });
      this.formObj.patchValue(createObj);
    }
  }

  // get policy data function
  getPolicyInfo() {
    this.policyDataSub$ = this.policyService.getPolicyInfo().subscribe(data => {

      if (data && data.generalInfo) {
        this.policyInfo = data;
        this.companyId = data.generalInfo.corporationPolicyId;
      }
    });
  }

  // function for show & hide the collapse based on form data
  setFormData(obj, type) {
    if (type == this.policyType.core) {
      //tripRentalCar Tab
      this.tabFactoryObj.tripRentalCar.param = this.tabFactoryObj.tripRentalCar.setBenefitCheckboxes(obj, this.fields[tabName.tripRentalCar].id, '', '').param;
      this.tabFactoryObj.tripRentalCar.perform(this.tabFactoryObj.tripRentalCar.param);

      //Transportation Tab
      this.tabFactoryObj.tripTransportation.param = this.tabFactoryObj.tripTransportation.setBenefitCheckboxes(obj, this.fields[tabName.tripTransportation].id, '', '').param;
      this.tabFactoryObj.tripTransportation.perform(this.tabFactoryObj.tripTransportation.param);

      //Lodging Tab
      this.tabFactoryObj.tripLodging.param = this.tabFactoryObj.tripLodging.setBenefitCheckboxes(obj, this.fields[tabName.tripLodging].id, '', '').param;
      this.tabFactoryObj.tripLodging.perform(this.tabFactoryObj.tripLodging.param);

      //Meal Tab
      this.tabFactoryObj.tripMeals.param = this.tabFactoryObj.tripMeals.setBenefitCheckboxes(obj, this.fields[tabName.tripMeals].id, '', '').param;
      this.tabFactoryObj.tripMeals.perform(this.tabFactoryObj.tripMeals.param);
    } else {
      //tripRentalCar Tab for flex
      this.tabFactoryObj.tripRentalCarFlex.param = this.tabFactoryObj.tripRentalCarFlex.setBenefitCheckboxes(obj, this.fields[tabName.tripRentalCar].id, '', '').param;
      this.tabFactoryObj.tripRentalCarFlex.perform(this.tabFactoryObj.tripRentalCarFlex.param);

      //Transportation Tab for flex
      this.tabFactoryObj.tripTransportationFlex.param = this.tabFactoryObj.tripTransportationFlex.setBenefitCheckboxes(obj, this.fields[tabName.tripTransportation].id, '', '').param;
      this.tabFactoryObj.tripTransportationFlex.perform(this.tabFactoryObj.tripTransportationFlex.param);

      //Lodging Tab for flex
      this.tabFactoryObj.tripLodgingFlex.param = this.tabFactoryObj.tripLodgingFlex.setBenefitCheckboxes(obj, this.fields[tabName.tripLodging].id, '', '').param;
      this.tabFactoryObj.tripLodgingFlex.perform(this.tabFactoryObj.tripLodgingFlex.param);

      //Meal Tab for flex
      this.tabFactoryObj.tripMealsFlex.param = this.tabFactoryObj.tripMealsFlex.setBenefitCheckboxes(obj, this.fields[tabName.tripMeals].id, '', '').param;
      this.tabFactoryObj.tripMealsFlex.perform(this.tabFactoryObj.tripMealsFlex.param);
    }
  }

  // This method is used to create Reactive Form.
  createMainForm() {
    this.formObj = this.fb.group({});
    let group = {}
    this.fields.forEach((element, index) => {

      group[element.id] = new FormControl('', []);
      group[element.dataList] = new FormControl('', []);

    });
    this.formObj = new FormGroup(group);
  }

  // save data function
  save(actionType) {
    this.tripRentalCarList = [];
    this.transportationFormDataList = [];
    this.lodgingFormDataList = [];
    this.mealsFormDataList = [];
    this.tripRentalCarListFlex = [];
    this.transportationFormDataListFlex = [];
    this.lodgingFormDataListFlex = [];
    this.mealsFormDataListFlex = [];
    this.childTabFormData = [];
    this.pointValue = null;

    this.resetValidation(this.tabFactoryObj.tripRentalCar, this.tabFactoryObj.tripTransportation, this.tabFactoryObj.tripLodging, this.tabFactoryObj.tripMeals, this.benefitTabObj);
    this.resetValidation(this.tabFactoryObj.tripRentalCarFlex, this.tabFactoryObj.tripTransportationFlex, this.tabFactoryObj.tripLodgingFlex, this.tabFactoryObj.tripMealsFlex);
    this.notify.next(true);
    this.isNext = true;
    this.saveData(actionType);
  }

  // save the data
  saveData(actionType) {
    this.formObj.get(this.fields[tabName.tripRentalCar].dataList).patchValue(this.tripRentalCarList);
    this.formObj.get(this.fields[tabName.tripTransportation].dataList).patchValue(this.transportationFormDataList);
    this.formObj.get(this.fields[tabName.tripLodging].dataList).patchValue(this.lodgingFormDataList);
    this.formObj.get(this.fields[tabName.tripMeals].dataList).patchValue(this.mealsFormDataList);
    this.formObj.get(this.fields[tabName.tripRentalCarFlex].dataList).patchValue(this.tripRentalCarListFlex);
    this.formObj.get(this.fields[tabName.tripTransportationFlex].dataList).patchValue(this.transportationFormDataListFlex);
    this.formObj.get(this.fields[tabName.tripLodgingFlex].dataList).patchValue(this.lodgingFormDataListFlex);
    this.formObj.get(this.fields[tabName.tripMealsFlex].dataList).patchValue(this.mealsFormDataListFlex);

    // Validate All Tabs data
    let isFormValid = this.isFormValid(this.formObj, this.benefitTabObj, this.tabFactoryObj.tripRentalCar,
      this.tabFactoryObj.tripTransportation, this.tabFactoryObj.tripLodging, this.tabFactoryObj.tripMeals,
      this.tabFactoryObj.tripRentalCarFlex, this.tabFactoryObj.tripTransportationFlex, this.tabFactoryObj.tripLodgingFlex,
      this.tabFactoryObj.tripMealsFlex) && (this.serviceType == this.policyType.core || this.pointValue);

    // check error in core & flex tab if benefit type is both.
    if (!isFormValid && this.serviceType == this.policyType.both) {
      var arr = [];
      this.benefitTabObj['errorTabList'].forEach(element => {
        arr.push(element.tab)
      })

      if (!this.isChildFormValid(this.tabFactoryObj.tripRentalCar, this.tabFactoryObj.tripTransportation,
        this.tabFactoryObj.tripLodging, this.tabFactoryObj.tripMeals) || (arr.length > 0 && arr.indexOf(this.policyType.core) != -1))
        this.TabIndex = 0;
      else if (!this.isChildFormValid(this.tabFactoryObj.tripRentalCarFlex, this.tabFactoryObj.tripTransportationFlex,
        this.tabFactoryObj.tripLodgingFlex, this.tabFactoryObj.tripMealsFlex) || (arr.length > 0 && arr.indexOf(this.policyType.flex) != -1))
        this.TabIndex = 1;
    }

    if (!isFormValid) {
      this.commonService.errorAlert(CommonConstants.Message.RequiredMissing);
      return false;
    }

    // Check whether entire form is empty or not. If empty then set null in request object so that empty icon can be set in Menu option.
    let isFormEmpty = this.isFormEmpty(this.formObj);

    if (this.selectAtleastOnebenefit(actionType)) {

      const requestJson = this.getRequestJson(isFormEmpty);

      // This method will be called on Submit button to check whether benefits are filled up or not.
      if (actionType === this.actionType.Submit && !this.isFormReadyToSubmit(requestJson[0])) {
        this.commonService.errorAlert(CommonConstants.Message.NotReady);
        return false;
      }

      this.ngxService.start();
      if (this.preAcceptanceId || this.flexPreAcceptanceId) {
        let feeCodeList = requestJson;

        feeCodeList.forEach(element => {
          if (element.preAcceptanceTransportationList.length > 0 && element.preAcceptanceTransportationList[0].preAcceptanceTransportTypeList) {
            let feeArr = [];
            element.preAcceptanceTransportationList[0].preAcceptanceTransportTypeList.map(value => {
              if (typeof value === 'string') { feeArr.push({ "transportationTypeCode": value }); }
              else { feeArr.push({ "transportationTypeCode": value.transportationTypeCode }); }
            });
            element.preAcceptanceTransportationList[0].preAcceptanceTransportTypeList = feeArr;
          }
        });

        if (requestJson.length > 1 && this.flexPreAcceptanceId && this.preAcceptanceId) {
          this.preAcceptanceService.updatePreAcceptance(this.benefitId, this.preAcceptanceId, requestJson[0])
            .pipe(mergeMap((res: any) => this.preAcceptanceService.updatePreAcceptance(this.benefitId, this.flexPreAcceptanceId, requestJson[1])), retry(2))
            .subscribe((data: any) => {
              if (actionType === this.actionType.Save || actionType === this.actionType.Next) {
                this.getBenefitMenus(actionType);
              } else if (actionType === this.actionType.Submit) {
                this.ngxService.stop();
                this.commonService.successAlert(CommonConstants.Message.DataSaved);
                //this.router.navigate(['/viewPolicy']);
                this.router.navigate(['/policy/coreflex/edit/benefitSummary'], { queryParams: { id: this.companyId, bid: this.benefitId} });
              }
            });
        } else {
          let pid = this.preAcceptanceId ? this.preAcceptanceId : this.flexPreAcceptanceId;
          this.preAcceptanceService.updatePreAcceptance(this.benefitId, pid, requestJson[0]).subscribe((data: any) => {
            if (actionType === this.actionType.Save || actionType === this.actionType.Next) {
              this.getBenefitMenus(actionType);
            } else if (actionType === this.actionType.Submit) {
              this.ngxService.stop();
              this.commonService.successAlert(CommonConstants.Message.DataSaved);
              //this.router.navigate(['/viewPolicy']);
              this.router.navigate(['/policy/coreflex/edit/benefitSummary'], { queryParams: { id: this.companyId, bid: this.benefitId } });
            }
          });
        }
      }
      else {
        let feeCodeList = requestJson;
        feeCodeList.forEach(element => {
          if (element.preAcceptanceTransportationList.length > 0 && element.preAcceptanceTransportationList[0].preAcceptanceTransportTypeList) {
            let feeArr = [];
            element.preAcceptanceTransportationList[0].preAcceptanceTransportTypeList.map(value => {
              if (typeof value === 'string') { feeArr.push({ "transportationTypeCode": value }); }
              else { feeArr.push({ "transportationTypeCode": value.transportationTypeCode }); }
            });
            element.preAcceptanceTransportationList[0].preAcceptanceTransportTypeList = feeArr;
          }
        });

        if (requestJson.length > 1) {
          this.preAcceptanceService.savePreAcceptance(this.benefitId, requestJson[0])
            .pipe(mergeMap((res: any) => this.preAcceptanceService.savePreAcceptance(this.benefitId, requestJson[1])), retry(2))
            .subscribe((data: any) => {
              if (actionType === this.actionType.Save || actionType === this.actionType.Next) {
                this.getBenefitMenus(actionType);
              } else if (actionType === this.actionType.Submit) {
                this.ngxService.stop();
                this.commonService.successAlert(CommonConstants.Message.DataSaved);
                //this.router.navigate(['/viewPolicy']);
                this.router.navigate(['/policy/coreflex/edit/benefitSummary'], { queryParams: { id: this.companyId, bid: this.benefitId } });
              }
            });
        } else {
          this.preAcceptanceService.savePreAcceptance(this.benefitId, requestJson[0]).subscribe((data: any) => {
            if (actionType === this.actionType.Save || actionType === this.actionType.Next) {
              this.getBenefitMenus(actionType);
            } else if (actionType === this.actionType.Submit) {
              this.ngxService.stop();
              this.commonService.successAlert(CommonConstants.Message.DataSaved);
              //this.router.navigate(['/viewPolicy']);
              this.router.navigate(['/policy/coreflex/edit/benefitSummary'], { queryParams: { id: this.companyId, bid: this.benefitId } });
            }
          });
        }
      }
    }
  }

  getBenefitMenus(actionType) {
    this.menu$ = this.navigationService.getBenefitsMenu(this.benefitId).subscribe(response => {
      this.ngxService.stop();
      let policyBenefitCategoryObject = response.data.policyBenefitMenuResponseObjectList;     
      this.navigationService.setRawMenuList(policyBenefitCategoryObject);
      if (actionType == this.actionType.Save) {
        this.commonService.successAlert(CommonConstants.Message.SavedSuccess);
      }
      else if (actionType == this.actionType.Next) {
        super.next();
      } 
    });
  }

  // function for check alteast select one sub benefit in the  core , flex & both (core & flex).
  selectAtleastOnebenefit(actionType) {
    // Check whether entire form is empty or not. If empty then set null in request object so that empty icon can be set in Menu option.
    let isFormEmpty = this.isFormEmpty(this.formObj);

    if (isFormEmpty && (actionType === this.actionType.Next || actionType === this.actionType.Submit)) {
      this.commonService.errorAlert(CommonConstants.Message.EmptyData);
      this.TabIndex = 0;
      return false;
    } else if (!(this.formObj.get(this.fields[tabName.tripRentalCar].id).value || this.formObj.get(this.fields[tabName.tripTransportation].id).value ||
      this.formObj.get(this.fields[tabName.tripLodging].id).value || this.formObj.get(this.fields[tabName.tripMeals].id).value)) {
      this.commonService.errorAlert(CommonConstants.Message.EmptyData);
      this.TabIndex = 0;
      return false;
    } else if (this.serviceType == this.policyType.both && !(this.formObj.get(this.fields[tabName.tripRentalCar].dataList).value.length != 0 || this.formObj.get(this.fields[tabName.tripTransportation].dataList).value.length != 0 ||
      this.formObj.get(this.fields[tabName.tripLodging].dataList).value.length != 0 || this.formObj.get(this.fields[tabName.tripMeals].dataList).value.length != 0)) {
      this.commonService.errorAlert(CommonConstants.Message.EmptyData);
      this.TabIndex = 0;
      return false;
    } else if (this.serviceType == this.policyType.both && !(this.formObj.get(this.fields[tabName.tripRentalCarFlex].dataList).value.length != 0 || this.formObj.get(this.fields[tabName.tripTransportationFlex].dataList).value.length != 0 ||
      this.formObj.get(this.fields[tabName.tripLodgingFlex].dataList).value.length != 0 || this.formObj.get(this.fields[tabName.tripMealsFlex].dataList).value.length != 0)) {
      this.commonService.errorAlert(CommonConstants.Message.EmptyData);
      this.TabIndex = 1;
      return false;
    }
    return true;
  }

  //function for prepairing the API request object if benefit type is both then two request object will create.;
  getRequestJson(isFormEmpty) {
    let requestObj = [];
    let currentEmp = JSON.parse(sessionStorage.getItem('user'));
    let tempObj = {
      //"benefitConfigId": 0,
      "candidateSelectionInd": false,
      "candidateSelectionEmpTypeInd": false,
      "candidateSelectionHomeTypeInd": false,
      "transportationInd": this.formObj.get(this.fields[tabName.tripTransportation].id).value,
      "tripTransportationEmpTypeInd": false,
      "tripTransportationHomeTypeInd": false,
      "lodgingInd": this.formObj.get(this.fields[tabName.tripLodging].id).value,
      "tripLodgingEmpTypeInd": false,
      "tripLodgingHomeTypeInd": false,
      "mealsInd": this.formObj.get(this.fields[tabName.tripMeals].id).value,
      "tripMealsEmpTypeInd": false,
      "tripMealsHomeTypeInd": false,
      "rentalCarInd": this.formObj.get(this.fields[tabName.tripRentalCar].id).value,
      "benefitCode": "PREACCEPTANCE",
      "flexPoints": this.pointValue,
      "createdBy": currentEmp.empId,
      "updatedBy": currentEmp.empId,
      "activeInd": true,
      "preAcceptanceCandidateSelectionList": null,
      "preAcceptanceTripRentalCarList": this.formObj.get(this.fields[tabName.tripRentalCar].dataList).value,
      "preAcceptanceTransportationList": this.formObj.get(this.fields[tabName.tripTransportation].dataList).value,
      "preAcceptanceLodgingList": this.formObj.get(this.fields[tabName.tripLodging].dataList).value,
      "preAcceptanceMealsList": this.formObj.get(this.fields[tabName.tripMeals].dataList).value,
      "benefitComment": null,
    }
    const obj1 = isFormEmpty ? null : { ...tempObj, ...this.childTabFormData[0] }
    requestObj.push(obj1);

    if (this.serviceType == this.policyType.both && this.childTabFormData.length > 1) {
      const obj2 = isFormEmpty ? null : { ...tempObj, ...this.childTabFormData[1] }
      obj2.transportationInd = this.formObj.get(this.fields[tabName.tripTransportationFlex].id).value;
      obj2.lodgingInd = this.formObj.get(this.fields[tabName.tripLodgingFlex].id).value;
      obj2.mealsInd = this.formObj.get(this.fields[tabName.tripMealsFlex].id).value;
      obj2.rentalCarInd = this.formObj.get(this.fields[tabName.tripRentalCarFlex].id).value;
      obj2.preAcceptanceTripRentalCarList = this.formObj.get(this.fields[tabName.tripRentalCarFlex].dataList).value;
      obj2.preAcceptanceTransportationList = this.formObj.get(this.fields[tabName.tripTransportationFlex].dataList).value;
      obj2.preAcceptanceLodgingList = this.formObj.get(this.fields[tabName.tripLodgingFlex].dataList).value;
      obj2.preAcceptanceMealsList = this.formObj.get(this.fields[tabName.tripMealsFlex].dataList).value;
      obj1.flexPoints = null;

      requestObj.push(obj2);
    }
    return requestObj;
  }

  // reset data oparations on onchange benefit type
  getSelectedTab() {
    this.policyBenefitType$ = this.policyService.getFlexBenefitType().subscribe(data => {
      if (data) {
        if (this.serviceType != data) {
          this.serviceType = data;
          this.TabIndex = 0;
          this.formObj.reset();
          this.parentForm = null;
          this.resetFormFieldsValidation();
          this.resetCheckbox(this.tabFactoryObj.tripRentalCar, this.tabFactoryObj.tripTransportation, this.tabFactoryObj.tripLodging, this.tabFactoryObj.tripMeals);
          this.resetCheckbox(this.tabFactoryObj.tripRentalCarFlex, this.tabFactoryObj.tripTransportationFlex, this.tabFactoryObj.tripLodgingFlex, this.tabFactoryObj.tripMealsFlex);
        
          if ((this.preAcceptanceId > 0 || this.flexPreAcceptanceId > 0) && this.selectedTabType != data) {
            this.getChildDefaultData(this.defaultData);
          } else if ((this.preAcceptanceId > 0 || this.flexPreAcceptanceId > 0) && this.selectedTabType == data) {

            let orignaldata = JSON.parse(JSON.stringify(this.childTabData));
            this.getAPIData(orignaldata);
          }
          else {
            this.getChildDefaultData(this.defaultData);
          }
        }
      }
    });
  }

  // reset child data after benefit change.
  resetFormFieldsValidation() {
    this.fields.forEach((element, index) => {
      this.setFormValidator(element.dataList, null);
    });
  }

  // Get data from child tab component using Emit event
  saveCoreFlexBenefit(formData) {
    this.childTabFormData.push(formData);
  }

  // Get data from child tab component using Emit event
  getPointValue(formData) {
    this.pointValue = formData.flexPoints;
  }

  // on chackbox selection , accordian will display and mandatory
  CheckBoxesOnChange(e, ind, obj) {
    this.checkBoxes_onChange(e, this.chkEnum.ChkBenefit, obj);
    this.fields.forEach((element, index) => {
      if (ind == index) {
        if (e.target.checked) {
          this.setFormValidator(element.dataList, Validators.required);
        } else this.setFormValidator(element.dataList, null);
      }
    });
  };

  // Get data from child component using Emit event
  getChildFormData(formData, id, type) {
    if (id == this.fields[tabName.tripRentalCar].id) {
      this.tripRentalCarList.push(formData);
    } else if (id == this.fields[tabName.tripRentalCarFlex].id) {
      this.tripRentalCarListFlex.push(formData);
    } else if (id == this.fields[tabName.tripTransportation].id) {
      this.transportationFormDataList.push(formData);
    } else if (id == this.fields[tabName.tripTransportationFlex].id) {
      this.transportationFormDataListFlex.push(formData);
    } else if (id == this.fields[tabName.tripLodging].id) {
      this.lodgingFormDataList.push(formData);
    } else if (id == this.fields[tabName.tripLodgingFlex].id) {
      this.lodgingFormDataListFlex.push(formData);
    } else if (id == this.fields[tabName.tripMeals].id) {
      this.mealsFormDataList.push(formData);
    } else if (id == this.fields[tabName.tripMealsFlex].id) {
      this.mealsFormDataListFlex.push(formData);
    }
  }

  // exit function
  exit() {
    Swal.fire(this.commonService.confirmAlert(CommonConstants.Message.ExitMsg, "Policy Benefit App")).then((result) => {
      if (result.value) {
        this.router.navigate(['/viewPolicy']);
      }
    });
  }

  // back function
  back() {
    super.back();
  }

  ngOnDestroy(): void {
    if (this.policyBenefitType$)
      this.policyBenefitType$.unsubscribe();
    if (this.policyDataSub$)
      this.policyDataSub$.unsubscribe();
    if (this.data$)
      this.data$.unsubscribe();
    if (this.saveData$)
      this.saveData$.unsubscribe();
    if (this.get$)
      this.get$.unsubscribe();
    if (this.menu$)
      this.menu$.unsubscribe();
  }
}