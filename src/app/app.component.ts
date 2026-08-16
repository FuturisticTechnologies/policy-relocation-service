import { Component, OnInit } from '@angular/core';
import { LoginService } from './services/login.service';
import { CommonService } from '@app/core/commonServices/common.service';
import { CommonConstants } from '@app/core/commonConstants/constants';
import { NgxUiLoaderService } from 'ngx-ui-loader';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  loggedIn = false;
  user: any;
  constructor(
    private accountService: LoginService,
    private commonService: CommonService,
    private ngxService: NgxUiLoaderService) {


    this.accountService.user.subscribe(x =>(
        this.loggedIn = x.isLoggedIn
      ));
    this.user = this.accountService.userValue;
  }

  ngOnInit() {
    this.commonService.removeItem(CommonConstants.StorageKey.IsNewPolicy);
    this.commonService.removeItem(CommonConstants.StorageKey.IsCoreFlex);
  }

}
