import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { PolicyService, NavigationService } from '@app/policy/services';
import { Subscription } from 'rxjs/Subscription';

import { CommonService } from '@app/core/commonServices/common.service';
import { CommonConstants } from '@app/core/commonConstants/constants';

import * as $ from "jquery";
//declare const $: any;
declare interface RouteInfo {
    path: string;
    title: string;
    icon: string;
    class: string;
}
export const ROUTES: RouteInfo[] = [    
    { path: '/viewPolicy', title: 'View/Edit Policy Forms',  icon:'search', class: '' },
    { path: '/policy/create', title: 'Add New Policy Form',  icon:'content_paste', class: '' },   
];

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit, OnDestroy {
  menuItems = [];
  navigationList: any[];

  routeSub$: Subscription;
  policies$: Subscription;
  navigation$: Subscription;
  menu$: Subscription;

  companyId = 0;
  isPolicyEdit = false;
  policyInfo: any;
  IsNewPolicy;
  menuObject: any;
  benefitId = 0;
  

  constructor(public policyService: PolicyService,
    public navigationService: NavigationService,
    private router : Router,
    private activateRoute: ActivatedRoute,
    public commonService: CommonService) { }

  ngOnInit() {   
  this.navigationList = [];
  this.menuItems = [];  
  

  if(this.router.url.toLowerCase().includes('edit'))
    {
      this.isPolicyEdit = true;
      this.getRouteParams();
      this.navigation$ = this.navigationService.getNavigationInfo().subscribe(data => {
        this.IsNewPolicy = this.commonService.getItemFromMemory(CommonConstants.StorageKey.IsNewPolicy);
        this.navigationList = [];
        this.menuItems = [];
    
        if(this.IsNewPolicy) {
          this.navigationList = data;
          
          if(this.navigationList.indexOf('generalinfo') === -1)
            this.navigationList.splice(0, 0, "generalinfo");

          if(this.navigationList.indexOf('policybenefits') === -1)
            this.navigationList.splice(1, 0, "policybenefits");

          this.menuItems.push( { path: '/policy/edit/' + 'generalinfo', title: 'General Information', icon: 'pending_actions',  id: 'generalinfo', class: ''});
          if (this.commonService.getItemFromMemory(CommonConstants.StorageKey.IsCoreFlex)) {
            this.menuItems.push({ path: '/policy/coreflex/edit/' + 'policySetup', title: 'Flex Policy Setup', icon: 'pending_actions', id: 'policySetup', class: 'disabled' });
            this.menuItems.push({ path: '/policy/coreflex/edit/' + 'policybenefits', title: 'Policy Benefits Categories', icon: 'pending_actions', id: 'policybenefits', class: 'disabled' });
          }else{
            this.menuItems.push( { path: '/policy/edit/' + 'policybenefits', title: 'Policy Benefits Categories', icon: 'pending_actions',  id: 'policybenefits', class: 'disabled'}); 
          }           
          
        } else if(data && data.length > 0) {

          this.navigationList = data;
          
          if(this.navigationList.indexOf('generalinfo') === -1)
            this.navigationList.splice(0, 0, "generalinfo");

          if (this.commonService.getItemFromMemory(CommonConstants.StorageKey.IsCoreFlex)) {
            if (this.navigationList.indexOf('policySetup') === -1)
              this.navigationList.splice(1, 0, "policySetup");

            if (this.navigationList.indexOf('policybenefits') === -1)
              this.navigationList.splice(2, 0, "policybenefits");
          } else{
            if(this.navigationList.indexOf('policybenefits') === -1)
            this.navigationList.splice(1, 0, "policybenefits");
          }

            this.getPolicyInfo();
            this.routeSub$ = this.activateRoute.queryParams.subscribe(params => {
              this.companyId = parseInt(params['id']) | 0;    
              this.benefitId = parseInt(params['bid']) | 0; 
            });
            this.getMenuList();
        }
      });
    } else {
      this.isPolicyEdit = false;
      this.menuItems = [
        { path: '/viewPolicy', title: 'View/Edit Policy Forms',  icon:'search', class: '' },
        { path: '/policy/create', title: 'Add New Policy Form',  icon:'content_paste', class: '' }
      ];
    }        
  }

  getRouteParams() {
    this.routeSub$ = this.activateRoute.queryParams.subscribe(params => {
      this.companyId = parseInt(params['id']) | 0;    
      this.benefitId = parseInt(params['bid']) | 0;  

      this.setMenu();
    });
  }

  getMenuList() {
    this.menu$ = this.navigationService.getRawMenuList().subscribe(data => {
      this.menuObject = data;
    });
    this.setMenu();
  }

  setMenu() {
    this.menuItems = [];    
    this.navigationList.forEach(menu => {
      let title = '';
      let menuClass = '';

      const menuObj = this.menuObject? this.menuObject.find(m => m['benefitCode'] === menu) : '';
            
      if(menu === 'generalinfo')
          title = 'General Information';
      else if (menu === 'policySetup')
          title = 'Flex Policy Setup';
      else if (menu === 'policybenefits')
          title = 'Policy Benefits Categories';
      else
         title = menuObj['benefitDesc'];
        
      if(menu == 'generalinfo' || menu == 'policybenefits' || menu == 'policySetup')
        menuClass = '';
      else
        menuClass = 'menu-pad';    
        

    
    let urlPath = ''
    if (this.commonService.getItemFromMemory(CommonConstants.StorageKey.IsCoreFlex)) {
      if(menu == 'generalinfo')
        urlPath = '/policy/edit/' + menu;
      else 
        urlPath = '/policy/coreflex/edit/' + menu;
    }else {
      urlPath = '/policy/edit/' + menu;
    }

    let obj={
      path: urlPath, 
      title: title.toLowerCase(), 
      icon: this.getIconFromMenuObj(menuObj),  
      id: menu, 
      class: menuClass,
      bid: this.benefitId,
      policyid: this.companyId
    }

    if(this.getBenefitId(menu) !=''){
      obj['sbid'] = this.getBenefitId(menu);
    }

    this.menuItems.push(obj);
    });
  }

  getBenefitId(routerName){
    return this.navigationService.getBenefitId(routerName);
   }

  getPolicyInfo() {
    this.policies$ = this.policyService.getPolicyInfo().subscribe(data => {
       this.policyInfo = data;        
     });
  }

  getIconFromMenuObj(menuObj) {
    if(menuObj)
      return menuObj['saveInd'] === true ? 'task_alt' : 'pending_actions';
    else
      return 'task_alt';
  }


isMobileMenu() {
      if ($(window).width() > 991) {
          return false;
      }
      return true;
  };

ngOnDestroy(): void {   

  this.navigationList = [];
  this.menuItems = [];

  if(this.routeSub$)
    this.routeSub$.unsubscribe();

  if(this.policies$)
    this.policies$.unsubscribe();

  if(this.navigation$)
    this.navigation$.unsubscribe();

  if(this.menu$)
    this.menu$.unsubscribe();  
  }
}
