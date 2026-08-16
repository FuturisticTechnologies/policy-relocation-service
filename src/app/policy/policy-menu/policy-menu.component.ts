import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import * as $ from "jquery";
//declare const $: any;
declare interface RouteInfo {
    path: string;
    title: string;
    icon: string;
    class: string;
}
// export const ROUTES: RouteInfo[] = [    
//     { path: '/policy/edit/generalinfo', title: 'General Information',  icon:'search', class: '' },
//     { path: '/policy/edit/autoloss', title: 'Auto Loss On Sale',  icon:'content_paste', class: '' }, 
//     { path: '/policy/edit/compensation', title: 'Compensation Services',  icon:'content_paste', class: '' },
//     { path: '/policy/edit/duphousing', title: 'Duplicate Housing',  icon:'content_paste', class: '' },  
// ];

// export const CREATE_ROUTE: RouteInfo[] = [
//   { path: '/policy/create', title: 'Create New Policy',  icon:'dashboard', id: 'create', subMenuItems: [] },
// ]

@Component({
  selector: 'app-policy-menu',
  templateUrl: './policy-menu.component.html',
  styleUrls: ['./policy-menu.component.css']
})
export class PolicyMenuComponent implements OnInit {

  menuItems = [];

  constructor(private router : Router) { }

  ngOnInit() {

    if(this.router.url.toLowerCase().includes('create'))
      {
        //this.menuItems = CREATE_ROUTE.filter(menuItem => menuItem);
        this.menuItems = [{ path: '/policy/create', title: 'Create New Policy',  icon:'dashboard', id: 'create', subMenuItems: [] }]
      }
    else if(this.router.url.toLowerCase().includes('edit'))
      {
        //this.menuItems = ROUTES.filter(menuItem => menuItem);
        this.setMenu();
      }

    //this.menuItems = CREATE_ROUTE.filter(menuItem => menuItem);
    
  }

  setMenu() {
    this.menuItems = [
      { path: '/policy/edit/generalinfo', title: 'General Information', icon: 'dashboard', id: "generalinfo", subMenuItems: [] },
      { path: '/policy/edit/autoloss', title: 'Auto Loss On Sale', icon: 'dashboard', id: "autoloss", subMenuItems: [] },
      { path: '/policy/edit/compensation', title: 'Compensation Services', icon: 'dashboard', id: "compensation", subMenuItems: [] },
      { path: '/policy/edit/duphousing', title: 'Duplicate Housing', icon: 'dashboard', id: "duphousing", subMenuItems: [] },
      { path: '/policy/edit/finalmove', title: 'Final Move', icon: 'dashboard', id: "finalmove", subMenuItems: [] },
      { path: '/policy/edit/homeleave', title: 'Home Leave', icon: 'dashboard', id: "homeleave", subMenuItems: [] },
      { path: '/policy/edit/homepurchase', title: 'Home Purchase', icon: 'dashboard', id: "homepurchase", subMenuItems: [] },
      { path: '/policy/edit/homesale', title: 'Home Sale', icon: 'dashboard', id: "homesale", subMenuItems: [] },
      { path: '/policy/edit/hostlocation', title: 'Host Location Services', icon: 'dashboard', id: "hostlocation", subMenuItems: [] },
      { path: '/policy/edit/househunting', title: 'Househunting Trips', icon: 'dashboard', id: "househunting", subMenuItems: [] },
      { path: '/policy/edit/immigration', title: 'Immigration', icon: 'dashboard', id: "immigration", subMenuItems: [] },
      { path: '/policy/edit/langtraining', title: 'Language Training', icon: 'dashboard', id: "langtraining", subMenuItems: [] },
      { path: '/policy/edit/culturaltraining', title: 'Cultural Training', icon: 'dashboard', id: "culturaltraining", subMenuItems: [] },
      { path: '/policy/edit/onetimepayment', title: 'One Time Payments and Reimbursements', icon: 'dashboard', id: "onetimepayment", subMenuItems: [] },
      { path: '/policy/edit/ongoingpayment', title: 'Ongoing Payments and Reimbursements', icon: 'dashboard', id: "ongoingpayment", subMenuItems: [] },
      { path: '/policy/edit/propmgt', title: 'Property Management', icon: 'dashboard', id: "propmgt", subMenuItems: [] },
      { path: '/policy/edit/assignmenthousing', title: 'Assignment Housing (Company Sponsored)', icon: 'dashboard', id: "assignmenthousing", subMenuItems: [] },
      { path: '/policy/edit/templiving', title: 'Temporay Living', icon: 'dashboard', id: "templiving", subMenuItems: [] },
      { path: '/policy/edit/householdgoods', title: 'Household Goods', icon: 'dashboard', id: "householdgoods", subMenuItems: [] },
      { path: '/policy/edit/usrental', title: 'US Rental Assistance', icon: 'dashboard', id: "usrental", subMenuItems: [] },
      { path: '/policy/edit/airesexpense', title: 'Aires Expense Management Services', icon: 'dashboard', id: "airesexpense", subMenuItems: [] }     
    ];
  }

  isMobileMenu() {
      if ($(window).width() > 991) {
          return false;
      }
      return true;
  };

}
