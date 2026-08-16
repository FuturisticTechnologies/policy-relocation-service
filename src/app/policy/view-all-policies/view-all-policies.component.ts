import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PoliciesDataSource } from '@app/policy/data/policies-data-source.model';
import { ViewAllPoliciesService, PolicyService } from '@app/policy/services';
import { GeneralInformationEntity } from '../models/general-information-entity';

import { CommonService } from '@app/core/commonServices/common.service';
import { CommonConstants } from '@app/core/commonConstants/constants';

import { DialogOverviewComponent } from './dialog-overview/dialog-overview.component';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import Swal from 'sweetalert2';
import { NgxUiLoaderService } from 'ngx-ui-loader';
export interface DialogData {
  companyId: number;
  companyName: string;
}

@Component({
  selector: 'app-view-all-policies',
  templateUrl: './view-all-policies.component.html',
  styleUrls: ['./view-all-policies.component.css']
})
export class ViewAllPoliciesComponent implements OnInit {

  generalInfo: GeneralInformationEntity;
  dataSource: PoliciesDataSource;
  //displayedColumns = ["policyName", "benefitStatusCode", "startDate"];
  policyData: GeneralInformationEntity[] = [];

  companyName: string;
  companyId: string;
  policyName: string;
  isFiltering: boolean = false;
  pageOfItems: Array<any>;
  pageSize: number = 10;
  currentEmp = 0;

  itemPerPage = [
    {name: '5', value: '5'},
    {name: '10', value: '10'},
    {name: '15', value: '15'},
    {name: '20', value: '20'}
  ]

  //@ViewChild(MatPaginator) paginator: MatPaginator;

  constructor(private viewPolicyService: ViewAllPoliciesService, 
              private route: Router,
              public commonService: CommonService,
              public dialog: MatDialog, 
              private policyService: PolicyService,
              private ngxService: NgxUiLoaderService) { }


  ngOnInit(): void {
      
      this.dataSource = new PoliciesDataSource(this.viewPolicyService);      
      this.currentEmp = JSON.parse(sessionStorage.getItem('user'));

      this.ngxService.start();
      this.dataSource.loadViewAllPolicies(this.currentEmp['empId']); 
      this.ngxService.stop();

      this.dataSource.policiesSubject$.subscribe(result => {
        this.policyData = result;
      });

      this.dataSource.loading$.subscribe(result => {
        this.isFiltering = result;
      });
      
      // this.viewPolicyService.getAllPolicies(companyNameFilter: .companyName, this.companyId, this.policyName).subscribe(response => {
      //     this.policyData = response;
      //     this.isFiltering = false;
      // });
  }

  onChangePage(pageOfItems) {
    // update current page of items
    this.pageOfItems = pageOfItems;
    //console.log('pageOfItems: ', this.pageOfItems);
  }

  // itemPerPage_onChange(event) {
  //   console.log('event: ', event.value);
  //   this.pageSize = event.value;
  // }

  filter() {    
    this.dataSource.loadViewAllPolicies(this.currentEmp['empId'], this.companyName, this.companyId, this.policyName);    
  }

  clearFilter() {
    this.companyName = null;
    this.companyId = null;
    this.policyName = null;

    this.filter();
  }

  viewPolicy(corpPolicyId: number, benftId: number) {
    this.commonService.removeItem(CommonConstants.StorageKey.IsNewPolicy);
    this.route.navigate(['/policy/edit/generalinfo'], { queryParams: { 'id': corpPolicyId, 'bid': benftId } });
  }

  ngAfterViewInit() {
      // this.paginator.page
      //     .pipe(
      //         tap(() => this.loadPoliciesPage())
      //     )
      //     .subscribe();
  }

  loadPoliciesPage() {
      // this.dataSource.loadViewAllPolicies();
          // pageIndex: this.paginator.pageIndex,
          // pageSize: this.paginator.pageSize);
  }

  clone(rowcompanyId: number, rowcompanyName: string, rowPolicyName: string, rowCorpId: number) {
    console.log("Policy Cloning Data ::", rowcompanyId, rowcompanyName, rowPolicyName
      , rowCorpId);

    // const dialogRef = this.dialog.open(DialogOverviewComponent, {
    //   width: '800px',
    //   height: '400px',
    //   data: { companyId: rowcompanyId, companyName: rowcompanyName }
    // });

    const dialogConfig = new MatDialogConfig();

    dialogConfig.data = { 
        companyId: rowcompanyId, 
        companyName: rowcompanyName, 
        rowPolicyName: rowPolicyName, 
        fromCorporationPolicyId: rowCorpId.toString() 
    };
    
    dialogConfig.width = '600px';
    dialogConfig.height = '300px';
    dialogConfig.hasBackdrop = true;
    dialogConfig.disableClose = true;

    let dialogRef = this.dialog.open(DialogOverviewComponent, dialogConfig);

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
    });
  }

  delete(benefitId) {    
    Swal.fire(this.commonService.confirmAlert(CommonConstants.Message.DeleteMsg, "Policy Benefit App")).then((result) => {
      if (result.value) {
        this.ngxService.start();
        this.policyService.deletePolicy(benefitId).subscribe((res) => {
          if(res) {
            this.ngxService.stop();
            this.commonService.successAlert(CommonConstants.Message.DeleteSuccessMsg);
            this.filter();
          }
        });
      }
    });
  }

  getPolicyType(val: string): string {
    return this.policyService.getPolicyTypeDesc(val);
  }

  getHomeOwnerType(val: string): string {
    return this.policyService.getHomeOwnerTypeDesc(val);
  }

  getEmployeeType(val: string): string {
    return this.policyService.getEmployeeTypeDesc(val);
  }

}
