import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { LocationStrategy, HashLocationStrategy} from '@angular/common';
import { BrowserModule  } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

// App Routing
import { AppRoutingModule } from './app-routing.module';

// App Components
import { AppComponent } from './app.component';

// Shared Module
import { SharedModule } from '@app/shared/shared.module';

// Third party Module
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxUiLoaderModule, NgxUiLoaderConfig, SPINNER, POSITION, PB_DIRECTION } from 'ngx-ui-loader';

// Interceptors
import { ErrorInterceptor } from '@app/core/interceptors/error.interceptor';
import { MockInterceptor } from '@app/core/interceptors/mock.interceptor'; // TEMP — local UI review only

// User Defined Components
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { AuthComponent } from './auth/auth.component';


//https://ngx-ui-loader.stackblitz.io/
//https://github.com/t-ho/ngx-ui-loader
const ngxUiLoaderConfig: NgxUiLoaderConfig = {
  bgsColor: 'red',
  bgsPosition: POSITION.bottomCenter,
  bgsSize: 40,
  bgsType: SPINNER.rectangleBounce,
  pbDirection: PB_DIRECTION.leftToRight, // progress bar direction
  pbThickness: 5, // progress bar thickness  
  fgsType: "three-strings",  
  //logoUrl: "assets/img/dca_logo1_small.png",
  //logoSize: 30
};

@NgModule({
  imports: [
    BrowserModule,
    SharedModule,
    BrowserAnimationsModule,
    NgSelectModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    CommonModule,
    RouterModule,
    AppRoutingModule,
    NgxUiLoaderModule.forRoot(ngxUiLoaderConfig),
  ],
  declarations: [
    AppComponent,
    AdminLayoutComponent,
    AuthComponent

  ],
  providers: [
    { provide: LocationStrategy, useClass: HashLocationStrategy },
    { provide: HTTP_INTERCEPTORS, useClass: MockInterceptor, multi: true }, // TEMP — local UI review only
    { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true }],
  bootstrap: [AppComponent]
})
export class AppModule { }
