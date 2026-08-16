import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, Subscription } from 'rxjs';
import { HttpClient, HttpParams } from '@angular/common/http';

import { BaseService } from '@app/core/commonServices/base.service';
import { CommonService } from '@app/core/commonServices/common.service';
import { CommonConstants } from '@app/core/commonConstants/constants';

/*

* Description: This service is used for policy navigation

* Author: Adesh

* Date: Feb 16, 2021

*/

@Injectable({
  providedIn: 'root'
})
export class NavigationService extends BaseService {

  // General Information Object
  public navList$ = new BehaviorSubject([]);
  navRequest = this.navList$.asObservable();

  // Policy Benefits Menu Object
  private menuList$ = new BehaviorSubject([]);  

  private navigationOrder = [
    'PREACCEPTANCE',
    'IMMIGRATION',
    'HOUSEHUNTING',
    'ONETIMEPMT',
    'ONGOINGPMT',
    'HHG',
    'FINALMOVE',
    'DESTSERVICE',
    'LANGTRAIN',
    'CULTURALTRAIN',
    'HOMELEAVE',
    'HOMESALE',
    'PROPMGMT',
    'DUPLICATEHOUSING',
    'TEMPLIVING',
    'ASSIGNHOUSING',
    'HOMEPURCHASE',
    'USRENTASSIST',
    'COMPENSATION'     
  ];

  public coreFlexNavigationOrder = [
    'ASSIGNHOUSING',
    'AIRPORTPICKUP',
    'APPLIANCEALLOW',
    'AREATOUR',
    'AUTOLOSSSALE',
    'AUTOREGISTERCOST',
    'AUTORENTAL',
    'AUTOSHIP',
    'CONCIERGESERVICE',
    'DUPLICATEHOUSING',
    'DEPARTURESRV',
    'DISCARDDONATE',
    'EQUITYADVANCE',
    'EQUITYLOAN',
    'FAMILYTRANSASSIST',
    'FURNITURERENTAL',
    'HOMESALEBONUS',
    'HOMEPURCHASE',
    'HOUSEHUNTING',
    'HSBVO',
    'HSDIRECTREIM',
    'HSGBO',
    'HSMARKETING',
    'LEASEBREAK',
    'LOSSONSALE',
    'LUMPSUM',
    'MISCRELOALLOW',
    'MORTGAGEDIFF',
    'MORTGAGESUB',
    'OTHONETIMEPAY',
    'PERMANENTSTORG',
    'PROPMGMT',
    'PETSHIP',
    'REIMMEMBERDUES',
    'REPATFINALMOVE',
    'REPATHOUSEGOOD',
    'REPATMISCALLOW',
    'REPATTEMPLIVING',
    'SCHOOLSEARCH',
    'SELFMOVE',
    'SETTLINGIN',
    'SURFSEAAIR',
    'TUTIONEDUCATION',
    'TEMPLIVING',
    'USRENTASSIST',
    'FINALMOVE',
    'HOMELEAVE',
    'IMMIGRATION',
    'CULTURALTRAIN',
    'LANGTRAIN',
    'PREACCEPTANCE',
    'SETTLINGOTHER',
    'LIFESTYLEOTHER',
    'HOUSINGOTHER',
    'MOVINGOTHER',
  ];

  constructor(protected http: HttpClient,public commonService: CommonService) { 
    super(http);
  }

  // Set Policy Navigation  -> Old Method
  // setNavigationInfo(obj: any) {
  //   const filteredList = ['policybenefits'];

  //   if(obj) {
  //     this.navigationOrder.forEach(key => {
  //       if(obj[key] === true) {
  //         filteredList.push(key);
  //       }
  //     });
  //   }
    
  //   this.navList$.next(filteredList);
  // }

  setNavigationInfo(obj: any) {
    // const filteredList = [{
    //   'benefitCode': 'policybenefits',
    //   'benefitDesc': 'Policy Benefits Categories',
    //   'subBenefitInd': false,
    //   'saveInd': true
    // }];

    const filteredList = ['policybenefits'];
   
    if (this.commonService.getItemFromMemory(CommonConstants.StorageKey.IsCoreFlex)) {
      if (obj) {
        console.log(this.coreFlexNavigationOrder)
        this.coreFlexNavigationOrder.forEach(key => {
          const menu = obj.find(m => m['benefitCode'] === key);
          if(menu)
            filteredList.push(menu['benefitCode']);
        });
      }
    }else{
      if(obj) {
        this.navigationOrder.forEach(key => {
          const menu = obj.find(m => m['benefitCode'] === key);
          if(menu)
            filteredList.push(menu['benefitCode']);
        });
      }
    }
    this.navList$.next(filteredList);
  }

  // Get Policy Navigation
  getNavigationInfo(): Observable<any> {
    return this.navList$.asObservable();
  }

  // Next button Event
  nextRoute(currentRoute: string): string {    
    
    currentRoute = currentRoute.substring(currentRoute.lastIndexOf('/') + 1);
    currentRoute = currentRoute.slice(0, currentRoute.indexOf('?')); //currentRoute.indexOf('?');
    const index = this.navList$.getValue().indexOf(currentRoute);

    if (index === -1) {
      return currentRoute;
    } else if (index === (this.navList$.getValue().length - 1)) {
      return currentRoute;
    } else {
      return this.navList$.getValue()[index + 1];
    }
  }

  // Back Button Event
  backRoute(currentRoute: string): string {
    
    currentRoute = currentRoute.substring(currentRoute.lastIndexOf('/') + 1);
    currentRoute = currentRoute.slice(0, currentRoute.indexOf('?'));
    const index = this.navList$.getValue().indexOf(currentRoute);

    if (index === -1) {
      return currentRoute;
    } 
    // else if (index === (this.navList$.getValue().length - 2)) {
    //   return 'policybenefits';
    // } 
    else {
      return this.navList$.getValue()[index - 1];
    }
  }

  // Check whether to show Next Button or Not
  showNextButton(currentRoute: string): boolean {
    currentRoute = currentRoute.substring(currentRoute.lastIndexOf('/') + 1);
    currentRoute = currentRoute.slice(0, currentRoute.indexOf('?'));
    const index = this.navList$.getValue().indexOf(currentRoute);

    if (index === (this.navList$.getValue().length - 1)) {
      return false;
    } else {
      return true;
    }
  }

  showNextOrSubmitButton(currentRoute: string): string {
    let showSubmitButton = this.isSubmitButtonVisible(currentRoute);

    return showSubmitButton ? 'SUBMIT': 'NEXT';
  }

  isSubmitButtonVisible(currentRoute: string): boolean {
    
    currentRoute = currentRoute.substring(currentRoute.lastIndexOf('/') + 1);
    currentRoute = currentRoute.slice(0, currentRoute.indexOf('?'));
    const index = this.navList$.getValue().indexOf(currentRoute);

    if (index === (this.navList$.getValue().length - 1)) {
      return true;
    } else {
      return false;
    }
  }

  setPolicyStatus(currentRoute: string, requestObj: any) {
    if(this.isSubmitButtonVisible(currentRoute)) {
      requestObj['generalInfo']['policyStatusCode'] = 'SUBMITTED';
    }
    else {
      requestObj['generalInfo']['policyStatusCode'] = 'DRAFT';
    }

    return requestObj;
  }

  getTotalSteps(): number {
    return (this.navList$.getValue().length - 1);
  }

  getCurrentStep(currentRoute: string): number {
    currentRoute = currentRoute.substring(currentRoute.lastIndexOf('/') + 1);
    currentRoute = currentRoute.slice(0, currentRoute.indexOf('?'));
    const index = this.navList$.getValue().indexOf(currentRoute);

    return index;
  }

  // GET: get policy benefit menu
  getBenefitsMenu(benefitId: number): Observable<any> {
    return this.http.get(`${this.apiBaseUrl + '/benefit/' + benefitId + '/menus' }`);
  }

  // Set the Menu object
  setRawMenuList(obj) {
    this.menuList$.next(obj);
  }

  // Get the Menu Object
  getRawMenuList(): Observable<any> {
    return this.menuList$.asObservable();
  }

  getBenefitId(routerUrl): string {
    let menuObj = this.menuList$.getValue().find(m => m['benefitCode'] === routerUrl);
    if(menuObj && menuObj['subBenefitId'])
      return menuObj['subBenefitId'].toString();
    else
      return '';    
  }
  
}
