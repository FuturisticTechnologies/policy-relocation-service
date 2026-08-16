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
import { FinalMoveService } from '@app/policy/final-move/final-move.service';
import { mergeMap, retry } from 'rxjs/operators';

enum tabName {
  finalMoveTransportation = 0,
  finalMoveLodging = 1,
  finalMoveMeals = 2,
  finalMoveTransportationFlex = 3,
  finalMoveLodgingFlex = 4,
  finalMoveMealsFlex = 5,
  flexPoints = 6
}


@Component({
  selector: 'app-flex-final-move',
  templateUrl: './flex-final-move.component.html',
  styleUrls: ['./flex-final-move.component.css']
})
export class FlexFinalMoveComponent extends BaseComponent implements OnInit, OnDestroy {

  // Variables Declaration
  policyInfo: any;
  serviceType = "flex";
  finalMoveTransportationList = [];
  finalMoveLodgingList = [];
  finalMoveMealsList = [];
  childTabFormData = [];
  finalMoveTransportationListFlex = [];
  finalMoveLodgingListFlex = [];
  finalMoveMealsListFlex = [];
  childTabFormDataFlex = [];
  fields = [];
  sbidCount = [];
  pointValue: number;


  // alias of enum to use in html
  constTabName = tabName

  notify: Subject<boolean> = new Subject();
  parentForm: any;

  //const
  actionType = CommonConstants.ActionType;
  coreFlexTab = CommonConstants.CoreFlexBenefitType;
  policyType = { core: "core", flex: "flex", both: "both" };
  chkEnum = CommonConstants.CHKBoxType;
  TabIndex = 0;
  sbid: number = 0;
  fbid: number = 0;
  defaultData = '';
  childTabData = [];
  selectedTabType: string
  SavedRequestType:string;

  // Subscription
  policyBenefitType$: Subscription;
  policyDataSub$: Subscription;
  data$: Subscription;
  routeSub$: Subscription;
  preAcceptancedata$: Subscription;
  get$: Subscription;
  menu$: Subscription;

  // Classes
  benefitTabObj: TabFactory;

  tabFactoryObj = {
    finalMoveTransportation: new TabFactory('finalMoveTransportation'),
    finalMoveLodging: new TabFactory('finalMoveLodging'),
    finalMoveMeals: new TabFactory('finalMoveMeals'),
    finalMoveTransportationFlex: new TabFactory('finalMoveTransportation'),
    finalMoveLodgingFlex: new TabFactory('finalMoveLodging'),
    finalMoveMealsFlex: new TabFactory('finalMoveMeals')

  }
  constructor(
    public router: Router,
    public fb: FormBuilder,
    public policyService: PolicyService,
    public commonService: CommonService,
    public navigationService: NavigationService,
    private activateRoute: ActivatedRoute,
    private ngxService: NgxUiLoaderService,
    private finalMoveService: FinalMoveService,
    public http: HttpClient) {
    super(router, fb, policyService, navigationService);
    this.benefitTabObj = new TabFactory("benefitTabObj");
  }

  ngOnInit(): void {

    this.fields = [
      { id: 'transportationInd', obj: this.tabFactoryObj.finalMoveTransportation, label: 'Final Move Transportation', dataList: "finalMoveTransportationList", type: 'core' },
      { id: 'lodgingInd', obj: this.tabFactoryObj.finalMoveLodging, label: 'Final Move Lodging', dataList: "finalMoveLodgingList", type: 'core' },
      { id: 'mealsInd', obj: this.tabFactoryObj.finalMoveMeals, label: 'Final Move Meals', dataList: "finalMoveMealsList", type: 'core' },
      { id: 'transportationIndFlex', obj: this.tabFactoryObj.finalMoveTransportationFlex, label: 'Final Move Transportation', dataList: "finalMoveTransportationListFlex", type: 'flex' },
      { id: 'lodgingIndFlex', obj: this.tabFactoryObj.finalMoveLodgingFlex, label: 'Final Move Lodging', dataList: "finalMoveMealsListFlex", type: 'flex' },
      { id: 'mealsIndFlex', obj: this.tabFactoryObj.finalMoveMealsFlex, label: 'Final Move Meals', dataList: "tripMealsListFlex", type: 'flex' },
      { id: 'flexPoints', obj: '', label: '', dataList: "benefitCode", type: '' }
    ]

    this.createMainForm();
    this.getSelectedTab();
    this.getRouteParams();
  }

  getRouteParams() {
    this.routeSub$ = this.activateRoute.queryParams.subscribe(params => {
      this.companyId = parseInt(params['id']) | 0;
      this.benefitId = parseInt(params['bid']) | 0;
      // this.sbid = parseInt(params['sbid']) | 0;
      // this.fbid = parseInt(params['fbid']) | 0;
    });

    this.policyService.getBenefitDefaultData('FINALMOVE').subscribe((config: any) => {
      if (config) {
        this.defaultData = config;
        this.menu$ = this.navigationService.getRawMenuList().subscribe(data => {

          let routeParameter = data.filter(x => x.benefitCode == "FINALMOVE");
          if (routeParameter && (this.sbid < 1 && this.fbid < 1)) {
            this.sbid = parseInt(routeParameter[0]?.subBenefitId) | 0;
            this.fbid = parseInt(routeParameter[0]?.flexBenefitId) | 0;

            if (this.sbid > 0 || this.fbid > 0) {
              this.getFinalMoveInfo();
            } else {
              this.getChildDefaultData(this.defaultData);
            }
          }
          else if (this.sbid < 1 && this.fbid < 1) {
            this.getChildDefaultData(this.defaultData);
          }
        });
      }
    });
  }


  getChildDefaultData(defaultData) {
    if (defaultData) {
      let data = [];
      let apiCoreData = [
        {
          "data": {
            "benefitDisplayName": defaultData.data.benefitDesc ? defaultData.data.benefitDesc : '',
            "customShortDesc": defaultData.data.coreShortDesc ? defaultData.data.coreShortDesc : '',
            "customLongDesc": defaultData.data.coreLongDesc ? defaultData.data.coreLongDesc : '',
            "benefitTypeCode": "",
          }
        },
        {
          "data": {
            "benefitDisplayName": defaultData.data.benefitDesc ? defaultData.data.benefitDesc : '',
            "customShortDesc": defaultData.data.flexShortDesc ? defaultData.data.flexShortDesc : '',
            "customLongDesc": defaultData.data.flexLongDesc ? defaultData.data.flexLongDesc : '',
            "benefitTypeCode": "",
          }
        },
      ]
      if (this.serviceType == this.policyType.core) {
        data.push(apiCoreData[0]);
        //this.policyService.setFlexBenefitType(this.policyType.core);
        data[0].data.benefitTypeCode = this.policyType.core.toUpperCase();
        this.parentForm = data[0]['data'];
      } else if (this.serviceType == this.policyType.flex) {
        data.push(apiCoreData[1]);
       // this.policyService.setFlexBenefitType(this.policyType.flex);
        data[0].data.benefitTypeCode = this.policyType.flex.toUpperCase();
        this.parentForm = data[0]['data'];
      } else if (this.serviceType == this.policyType.both) {
       // this.policyService.setFlexBenefitType(this.policyType.both);
        data.push(apiCoreData[0]);
        data.push(apiCoreData[1]);
        data[0].data.benefitTypeCode = this.policyType.core.toUpperCase();
        data[1].data.benefitTypeCode = this.policyType.flex.toUpperCase();
        this.parentForm = { [this.policyType.core]: data[0], [this.policyType.flex]: data[1] };
      }
    }
  }

  // get API call for core, flex & both tab
  getFinalMoveInfo() {

    // this.benefitId = 25;
    // this.sbid = 0;
    // this.fbid = 25;
    const request1 = this.finalMoveService.getFinalMove(this.benefitId, this.sbid);
    const request2 = this.finalMoveService.getFinalMove(this.benefitId, this.fbid);
    // const request1 = this.http.get('http://10.131.164.92:7112/benefits/25/final-move-benefits/32');
    // const request2 = this.http.get('http://10.131.164.92:7112/benefits/25/final-move-benefits/32');
    const requestArray = [];

    if (this.sbid > 0 && this.fbid > 0) {
      this.policyService.setFlexBenefitType(this.policyType.both);
      requestArray.push(request1);
      requestArray.push(request2);
    }
    else if (this.sbid > 0) {
      this.policyService.setFlexBenefitType(this.policyType.core);
      requestArray.push(request1);
    }
    else if (this.fbid > 0) {
      this.policyService.setFlexBenefitType(this.policyType.flex);
      requestArray.push(request2);
    }
    this.ngxService.start();
    forkJoin(requestArray).subscribe(results => {
      console.log(results);
      this.ngxService.stop();
      this.childTabData = results;
      let orignaldata = JSON.parse(JSON.stringify(this.childTabData));
      this.getAPIData(orignaldata);
    });
  }

  getAPIData(data) {


    if (data && data.length > 0) {
      if (this.serviceType == this.policyType.both && data.length > 1) {

        if (data[0]['data'].benefitType == this.policyType.core.toUpperCase()) {
          this.setFormCheckboxData(data[0]['data'], this.policyType.core);
          this.setFormData(data[0]['data'], this.policyType.core);
        }
        if (data[1]['data'].benefitType == this.policyType.flex.toUpperCase()) {
          this.setFormCheckboxData(data[1]['data'], this.policyType.flex);
          this.setFormData(data[1]['data'], this.policyType.flex);
        }
        this.selectedTabType = this.policyType.both;
        this.parentForm = { 'flex': data[1], 'core': data[0] };
      } else {

        let prop = data[0]['data'].benefitTypeCode ? data[0]['data'].benefitTypeCode : data[0]['data'].benefitType;
        this.selectedTabType = prop.toLowerCase();
        this.parentForm = data[0]['data'];
        this.setFormCheckboxData(data[0]['data'], this.policyType.core);
        this.setFormData(data[0]['data'], this.policyType.core);
      }
    }
  }

  // function for show & hide the collapse based on form data
  setFormData(obj, type) {
    if (type == this.policyType.core) {
      //Transportation Tab
      this.tabFactoryObj.finalMoveTransportation.param = this.tabFactoryObj.finalMoveTransportation.setBenefitCheckboxes(obj, this.fields[tabName.finalMoveTransportation].id, '', '').param;
      this.tabFactoryObj.finalMoveTransportation.perform(this.tabFactoryObj.finalMoveTransportation.param);

      //Lodging Tab
      this.tabFactoryObj.finalMoveLodging.param = this.tabFactoryObj.finalMoveLodging.setBenefitCheckboxes(obj, this.fields[tabName.finalMoveLodging].id, '', '').param;
      this.tabFactoryObj.finalMoveLodging.perform(this.tabFactoryObj.finalMoveLodging.param);

      //Meal Tab
      this.tabFactoryObj.finalMoveMeals.param = this.tabFactoryObj.finalMoveMeals.setBenefitCheckboxes(obj, this.fields[tabName.finalMoveMeals].id, '', '').param;
      this.tabFactoryObj.finalMoveMeals.perform(this.tabFactoryObj.finalMoveMeals.param);
    } else {
      //Transportation Tab for flex
      this.tabFactoryObj.finalMoveTransportationFlex.param = this.tabFactoryObj.finalMoveTransportationFlex.setBenefitCheckboxes(obj, this.fields[tabName.finalMoveTransportation].id, '', '').param;
      this.tabFactoryObj.finalMoveTransportationFlex.perform(this.tabFactoryObj.finalMoveTransportationFlex.param);

      //Lodging Tab for flex
      this.tabFactoryObj.finalMoveLodgingFlex.param = this.tabFactoryObj.finalMoveLodgingFlex.setBenefitCheckboxes(obj, this.fields[tabName.finalMoveLodging].id, '', '').param;
      this.tabFactoryObj.finalMoveLodgingFlex.perform(this.tabFactoryObj.finalMoveLodgingFlex.param);

      //Meal Tab for flex
      this.tabFactoryObj.finalMoveMealsFlex.param = this.tabFactoryObj.finalMoveMealsFlex.setBenefitCheckboxes(obj, this.fields[tabName.finalMoveMeals].id, '', '').param;
      this.tabFactoryObj.finalMoveMealsFlex.perform(this.tabFactoryObj.finalMoveMealsFlex.param);
    }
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

  getTabFormData(data) {
    const createObj = {};
    this.fields.forEach((element, index) => {
      if (data.hasOwnProperty(element.id)) {
        createObj[element.id] = data[element.id];
      }
    });
    this.formObj.patchValue(createObj);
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

  save(actionType) {

    this.finalMoveTransportationList = [];
    this.finalMoveLodgingList = [];
    this.finalMoveMealsList = [];
    this.finalMoveTransportationListFlex = [];
    this.finalMoveLodgingListFlex = [];
    this.finalMoveMealsListFlex = [];
    this.childTabFormData = [];
    this.pointValue = null;

    this.resetValidation(this.tabFactoryObj.finalMoveTransportation, this.tabFactoryObj.finalMoveTransportationFlex,
      this.tabFactoryObj.finalMoveLodging, this.tabFactoryObj.finalMoveLodgingFlex, this.tabFactoryObj.finalMoveMeals, this.tabFactoryObj.finalMoveMealsFlex, this.benefitTabObj);
    this.notify.next(true);
    this.isNext = true;
    this.saveData(actionType);
  }

  // save the data
  saveData(actionType) {
    this.formObj.get(this.fields[tabName.finalMoveTransportation].dataList).patchValue(this.finalMoveTransportationList);
    this.formObj.get(this.fields[tabName.finalMoveLodging].dataList).patchValue(this.finalMoveLodgingList);
    this.formObj.get(this.fields[tabName.finalMoveMeals].dataList).patchValue(this.finalMoveMealsList);
    this.formObj.get(this.fields[tabName.finalMoveTransportationFlex].dataList).patchValue(this.finalMoveTransportationListFlex);
    this.formObj.get(this.fields[tabName.finalMoveLodgingFlex].dataList).patchValue(this.finalMoveLodgingListFlex);
    this.formObj.get(this.fields[tabName.finalMoveMealsFlex].dataList).patchValue(this.finalMoveMealsListFlex);


    //this.policyInfo = super.setPolicyStatus(this.policyInfo);
    // Validate All Tabs data (Mar 10)
    let isFormValid = this.isFormValid(this.formObj, this.benefitTabObj,
      this.tabFactoryObj.finalMoveTransportation, this.tabFactoryObj.finalMoveLodging, this.tabFactoryObj.finalMoveMeals,
      this.tabFactoryObj.finalMoveTransportationFlex, this.tabFactoryObj.finalMoveLodgingFlex, this.tabFactoryObj.finalMoveMealsFlex)
      && (this.serviceType == this.policyType.core || this.pointValue);

    // check error in core & flex tab if benefit type is both.
    if (!isFormValid && this.serviceType == this.policyType.both) {
      var arr = [];
      this.benefitTabObj['errorTabList'].forEach(element => {
        arr.push(element.tab)
      });


      if (!this.isChildFormValid(this.tabFactoryObj.finalMoveTransportation,
        this.tabFactoryObj.finalMoveLodging, this.tabFactoryObj.finalMoveMeals) || (arr.length > 0 && arr.indexOf(this.policyType.core) != -1))
        this.TabIndex = 0;
      else if (!this.isChildFormValid(this.tabFactoryObj.finalMoveLodgingFlex, this.tabFactoryObj.finalMoveTransportationFlex,
        this.tabFactoryObj.finalMoveMealsFlex) || (arr.length > 0 && arr.indexOf(this.policyType.flex) != -1))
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
      if (this.sbid > 0 || this.fbid > 0) {
        let feeCodeList = requestJson;
        feeCodeList.forEach(element => {
          if (element.finalMoveTransportationList.length > 0 && element.finalMoveTransportationList[0].finalMoveTransportTypeList) {
            let feeArr = [];
            element.finalMoveTransportationList[0].finalMoveTransportTypeList.map(value => {
              if (typeof value === 'string') { feeArr.push({ "transportationTypeCode": value }); }
              else { feeArr.push({ "transportationTypeCode": value.transportationTypeCode }); }
            });
            element.finalMoveTransportationList[0].finalMoveTransportTypeList = feeArr;
          }
        });

        if (requestJson.length > 1) {
          if(this.sbid > 0 && this.fbid > 0)
          {
            this.finalMoveService.updateFinalMove(this.benefitId, this.sbid, requestJson[0])
            .pipe(mergeMap((res: any) => this.finalMoveService.updateFinalMove(this.benefitId, this.fbid, requestJson[1])))
            .subscribe((data: any) => {
              if (actionType === this.actionType.Save || actionType === this.actionType.Next) {
                this.getBenefitMenus(actionType);
              } else if (actionType === this.actionType.Submit) {
                this.ngxService.stop();
                this.commonService.successAlert(CommonConstants.Message.DataSaved);
                //this.router.navigate(['/viewPolicy']);
                this.router.navigate(['/policy/coreflex/edit/benefitSummary'], { queryParams: { id: this.companyId, bid: this.benefitId, sbid: this.sbid } });
              }
            });
          }
          else if(this.sbid > 0 && this.fbid < 1){
            this.finalMoveService.updateFinalMove(this.benefitId, this.sbid, requestJson[0])
            .pipe(mergeMap((res: any) => this.finalMoveService.saveFinalMove(this.benefitId, requestJson[1])))
            .subscribe((data: any) => {
              if (actionType === this.actionType.Save || actionType === this.actionType.Next) {
                this.getBenefitMenus(actionType);
              } else if (actionType === this.actionType.Submit) {
                this.ngxService.stop();
                this.commonService.successAlert(CommonConstants.Message.DataSaved);
                //this.router.navigate(['/viewPolicy']);
                this.router.navigate(['/policy/coreflex/edit/benefitSummary'], { queryParams: { id: this.companyId, bid: this.benefitId, sbid: this.sbid } });
              }
            });
          }
          else{
            this.finalMoveService.saveFinalMove(this.benefitId, requestJson[0])
            .pipe(mergeMap((res: any) => this.finalMoveService.updateFinalMove(this.benefitId, this.fbid, requestJson[1])))
            .subscribe((data: any) => {
              if (actionType === this.actionType.Save || actionType === this.actionType.Next) {
                this.getBenefitMenus(actionType);
              } else if (actionType === this.actionType.Submit) {
                this.ngxService.stop();
                this.commonService.successAlert(CommonConstants.Message.DataSaved);
                //this.router.navigate(['/viewPolicy']);
                this.router.navigate(['/policy/coreflex/edit/benefitSummary'], { queryParams: { id: this.companyId, bid: this.benefitId, sbid: this.sbid } });
              }
            });
          }
          
        } else {

          // if(){

          // }
          // else{
            this.finalMoveService.updateFinalMove(this.benefitId, this.sbid > 0 ? this.sbid : this.fbid, requestJson[0]).subscribe((data: any) => {
              if (actionType === this.actionType.Save || actionType === this.actionType.Next) {
                this.getBenefitMenus(actionType);
              } else if (actionType === this.actionType.Submit) {
                this.ngxService.stop();
                this.commonService.successAlert(CommonConstants.Message.DataSaved);
                //this.router.navigate(['/viewPolicy']);
                this.router.navigate(['/policy/coreflex/edit/benefitSummary'], { queryParams: { id: this.companyId, bid: this.benefitId, sbid: this.sbid } });
              }
            });
          }
          
        //}
      }
      else {
        let feeCodeList = requestJson;
        feeCodeList.forEach(element => {
          if (element.finalMoveTransportationList.length > 0 && element.finalMoveTransportationList[0].finalMoveTransportTypeList) {
            let feeArr = [];
            element.finalMoveTransportationList[0].finalMoveTransportTypeList.map(value => {
              if (typeof value === 'string') { feeArr.push({ "transportationTypeCode": value }); }
              else { feeArr.push({ "transportationTypeCode": value.transportationTypeCode }); }
            });
            element.finalMoveTransportationList[0].finalMoveTransportTypeList = feeArr;
          }
        });

        if (requestJson.length > 1) {
          this.finalMoveService.saveFinalMove(this.benefitId, requestJson[0])
            .pipe(mergeMap((res: any) => this.finalMoveService.saveFinalMove(this.benefitId, requestJson[1])))
            .subscribe((data: any) => {
              if (actionType === this.actionType.Save || actionType === this.actionType.Next) {
                this.getBenefitMenus(actionType);
              } else if (actionType === this.actionType.Submit) {
                this.ngxService.stop();
                this.commonService.successAlert(CommonConstants.Message.DataSaved);
                //this.router.navigate(['/viewPolicy']);
                this.router.navigate(['/policy/coreflex/edit/benefitSummary'], { queryParams: { id: this.companyId, bid: this.benefitId, sbid: this.sbid } });
              }
            });
        } else {
          this.finalMoveService.saveFinalMove(this.benefitId, requestJson[0]).subscribe((data: any) => {
            if (actionType === this.actionType.Save || actionType === this.actionType.Next) {
              this.getBenefitMenus(actionType);
            } else if (actionType === this.actionType.Submit) {
              this.ngxService.stop();
              this.commonService.successAlert(CommonConstants.Message.DataSaved);
              //this.router.navigate(['/viewPolicy']);
              this.router.navigate(['/policy/coreflex/edit/benefitSummary'], { queryParams: { id: this.companyId, bid: this.benefitId, sbid: this.sbid } });
            }
          });
        }
      }
    }
  }


  // Get data from child tab component using Emit event
  getPointValue(formData) {
    this.pointValue = formData.flexPoints;
  }

  selectAtleastOnebenefit(actionType) {
    // Check whether entire form is empty or not. If empty then set null in request object so that empty icon can be set in Menu option.
    let isFormEmpty = this.isFormEmpty(this.formObj);

    if (isFormEmpty && (actionType === this.actionType.Next || actionType === this.actionType.Submit)) {
      this.commonService.errorAlert(CommonConstants.Message.EmptyData);
      this.TabIndex = 0;
      return false;
    } else if (!(this.formObj.get(this.fields[tabName.finalMoveTransportation].id).value ||
      this.formObj.get(this.fields[tabName.finalMoveLodging].id).value || this.formObj.get(this.fields[tabName.finalMoveMeals].id).value)) {
      this.commonService.errorAlert(CommonConstants.Message.EmptyData);
      this.TabIndex = 0;
      return false;
    } else if (this.serviceType == 'both' && !(this.formObj.get(this.fields[tabName.finalMoveTransportation].dataList).value.length != 0 ||
      this.formObj.get(this.fields[tabName.finalMoveLodging].dataList).value.length != 0 || this.formObj.get(this.fields[tabName.finalMoveMeals].dataList).value.length != 0)) {
      this.commonService.errorAlert(CommonConstants.Message.EmptyData);
      this.TabIndex = 0;
      return false;
    } else if (this.serviceType == 'both' && !(this.formObj.get(this.fields[tabName.finalMoveTransportationFlex].dataList).value.length != 0 ||
      this.formObj.get(this.fields[tabName.finalMoveLodgingFlex].dataList).value.length != 0 || this.formObj.get(this.fields[tabName.finalMoveMealsFlex].dataList).value.length != 0)) {
      this.commonService.errorAlert(CommonConstants.Message.EmptyData);
      this.TabIndex = 1;
      return false;
    }
    return true;
  }

  // Get Data from Service Endpoint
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




  //  function for prepair API request obj;
  getRequestJson(isFormEmpty) {
    let requestObj = [];
    let currentEmp = JSON.parse(sessionStorage.getItem('user'));
    let tempObj = {
      //"benefitConfigId": 0
      "transportationInd": this.formObj.get(this.fields[tabName.finalMoveTransportation].id).value,
      "lodgingInd": this.formObj.get(this.fields[tabName.finalMoveLodging].id).value,
      "mealsInd": this.formObj.get(this.fields[tabName.finalMoveMeals].id).value,
      "lodgingEmpTypeInd": false,
      "lodgingHomeTypeInd": false,
      "mealsEmpTypeInd": false,
      "mealsHomeTypeInd": false,
      "transportationEmpTypeInd": false,
      "transportationHomeTypeInd": false,
      "benefitComment": "",
      "benefitCode": "FINALMOVE",
      "flexPoints": this.pointValue,
      "createdBy": currentEmp.empId,
      "updatedBy": currentEmp.empId,
      "activeInd": true,
      "finalMoveLodgingList": this.formObj.get(this.fields[tabName.finalMoveLodging].dataList).value,
      "finalMoveMealsList": this.formObj.get(this.fields[tabName.finalMoveMeals].dataList).value,
      "finalMoveTransportationList": this.formObj.get(this.fields[tabName.finalMoveTransportation].dataList).value
    }

    const obj1 = isFormEmpty ? null : { ...tempObj, ...this.childTabFormData[0] }
    requestObj.push(obj1);

    if (this.serviceType == this.policyType.both && this.childTabFormData.length > 1) {
      const obj2 = isFormEmpty ? null : { ...tempObj, ...this.childTabFormData[1] }
      obj2.transportationInd = this.formObj.get(this.fields[tabName.finalMoveTransportationFlex].id).value;
      obj2.lodgingInd = this.formObj.get(this.fields[tabName.finalMoveLodgingFlex].id).value;
      obj2.mealsInd = this.formObj.get(this.fields[tabName.finalMoveMealsFlex].id).value;
      obj2.finalMoveTransportationList = this.formObj.get(this.fields[tabName.finalMoveTransportationFlex].dataList).value;
      obj2.finalMoveLodgingList = this.formObj.get(this.fields[tabName.finalMoveLodgingFlex].dataList).value;
      obj2.finalMoveMealsList = this.formObj.get(this.fields[tabName.finalMoveMealsFlex].dataList).value;
      obj1.flexPoints = null;
      requestObj.push(obj2);
    }
    return requestObj;
  }

  // oparations on change benefit type

  getSelectedTab() {

    this.policyBenefitType$ = this.policyService.getFlexBenefitType().subscribe(data => {

      if (data) {
        if (this.serviceType != data) {
          this.serviceType = data;
          this.TabIndex = 0;
          this.formObj.reset();
          this.parentForm = null;
          this.resetFormFieldsValidation();
          this.resetFormFieldsValidation();
          this.resetCheckbox(this.tabFactoryObj.finalMoveTransportation, this.tabFactoryObj.finalMoveLodging, this.tabFactoryObj.finalMoveMeals);
          this.resetCheckbox(this.tabFactoryObj.finalMoveTransportationFlex, this.tabFactoryObj.finalMoveLodgingFlex, this.tabFactoryObj.finalMoveMealsFlex);

          if ((this.sbid > 0 || this.fbid > 0) && this.selectedTabType != data) {
            this.getChildDefaultData(this.defaultData);
          } else if ((this.sbid > 0 || this.fbid > 0) && this.selectedTabType == data) {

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
    if (id == this.fields[tabName.finalMoveTransportation].id) {
      this.finalMoveTransportationList.push(formData);
    } else if (id == this.fields[tabName.finalMoveLodging].id) {
      this.finalMoveLodgingList.push(formData);
    } else if (id == this.fields[tabName.finalMoveMeals].id) {
      this.finalMoveMealsList.push(formData);
    } else if (id == this.fields[tabName.finalMoveTransportationFlex].id) {
      this.finalMoveTransportationListFlex.push(formData);
    } else if (id == this.fields[tabName.finalMoveLodgingFlex].id) {
      this.finalMoveLodgingListFlex.push(formData);
    } else if (id == this.fields[tabName.finalMoveMealsFlex].id) {
      this.finalMoveMealsListFlex.push(formData);
    }
  }


  flexPointsChange(controlName) {
    if (controlName == this.fields[tabName.flexPoints].id) {
      let valueToRound = this.formObj.controls[this.fields[tabName.flexPoints].id].value;
      let step = 0.5;
      this.formObj.controls[this.fields[tabName.flexPoints].id].setValue(Math.round(valueToRound / step) * step);
    }
  }

  exit() {
    Swal.fire(this.commonService.confirmAlert(CommonConstants.Message.ExitMsg, "Policy Benefit App")).then((result) => {
      if (result.value) {
        this.router.navigate(['/viewPolicy']);
      }
    });
  }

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
    if (this.get$)
      this.get$.unsubscribe();
    if (this.menu$)
      this.menu$.unsubscribe();
  }
}
