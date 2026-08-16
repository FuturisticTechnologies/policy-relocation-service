import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { environment } from '@environments/environment';
import { throwError } from 'rxjs';

/*

* Description: This service is used as a base service for all other services

* Author: Adesh

* Date: Feb 10, 2021

*/

@Injectable({
  providedIn: 'root'
})
export class BaseService {

// Properties Declarations

protected baseUrl: string;
protected httpHeaders: HttpHeaders;
protected apiBaseUrl: string;
protected companyApiBaseUrl:string;

constructor( protected http: HttpClient ) {
  this.baseUrl = environment.baseUrl;
  this.apiBaseUrl = environment.apiBaseUrl;
  this.companyApiBaseUrl = environment.companyApiBaseUrl;
}

// Method to Catch Errors
handleError(error: HttpErrorResponse) {

  let errorMessage = 'Unknown error!';
  if (error.error instanceof ErrorEvent) {
    // Client-side errors
    errorMessage = `Error: ${error.error.message}`;
  } else {
    // Server-side errors
    errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
  }
  window.alert(errorMessage);

  return throwError(errorMessage);
}

}
