import { Injectable } from '@angular/core';
import { HttpRequest, HttpHandler, HttpEvent, HttpInterceptor } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

import { CommonService } from '@app/core/commonServices/common.service';
import { NgxUiLoaderService } from 'ngx-ui-loader';

/*

* Description: This interceptor is used for tracing HTTP service errors

* Author: Adesh

* Date: Feb 11, 2021

*/

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {

  constructor(
    private router: Router,
    private commonService: CommonService,
    private ngxService: NgxUiLoaderService
  ) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(catchError(err => {
      

      // if (err.status === 404 && err.error.message[0].toLowerCase()=="record does not exist.") {
       
      //   this.ngxService.stopAll();      
      // }
      // else
      // {
        if (err.status === 401) {
          // auto logout if 401 response returned from api
          this.router.navigateByUrl('unauthorized');  
          this.ngxService.stopAll();      
        }
  
        if (err) {
          const error = err.error && err.error.message ? err.error.message : (err.statusText || 'Unknown error');
          const errorText = Array.isArray(error) ? error.join('\n\r') : String(error);

          this.commonService.errorAlert(errorText);
          this.ngxService.stopAll();
        }
        
        return throwError(err);
      //}

      
    }))
  }
}
