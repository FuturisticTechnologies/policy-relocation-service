import { TestBed, async } from '@angular/core/testing';

import { AppComponent } from './app.component';
import { LoginService } from './services/login.service';
import { CommonService } from '@app/core/commonServices/common.service';
import { CommonConstants } from '@app/core/commonConstants/constants';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { RouterTestingModule } from "@angular/router/testing";
import { HttpClientModule } from '@angular/common/http';

describe('AppComponent', () => {
  let loginService: LoginService;
  let commonService: CommonService;
  let ngxUiLoaderService: NgxUiLoaderService;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule.withRoutes([]), HttpClientModule],
      declarations: [
        AppComponent
      ],
      providers: [LoginService, CommonService, NgxUiLoaderService]
    }).compileComponents();

    loginService = TestBed.inject(LoginService);
    commonService = TestBed.inject(CommonService);
    ngxUiLoaderService = TestBed.inject(NgxUiLoaderService);
  }));

  it('should create the app', async(() => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  }));  
});
