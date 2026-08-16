import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

// Third Party Import
import Swal from 'sweetalert2'

/*

* Description: This service will contain commonly used services across the application

* Author: Adesh

* Date: Feb 11, 2021

*/

@Injectable({
  providedIn: 'root'
})
export class CommonService {

constructor( protected http: HttpClient ) { }

successAlert(message: string) {

  Swal.fire({
    icon: 'success',    
    title: 'Success',
    html: message,
    footer: '',
    backdrop: true,
    allowEnterKey: true,
    allowOutsideClick: false,
    allowEscapeKey: false,
    showCloseButton: true,
    onClose: () => { }
  });
}

errorAlert(message: string, _title: string = 'Error') {
  Swal.fire({
    icon: 'error',    
    title: _title,
    html: message,
    footer: '',
    backdrop: true,
    allowEnterKey: true,
    allowOutsideClick: false,
    allowEscapeKey: false,
    showCloseButton: true,
    onClose: () => { }
  });
}

infoAlert(message: string) {    
  Swal.fire({
    icon: 'info',    
    title: 'Info',
    html: message,
    footer: '',
    backdrop: true,
    allowEnterKey: true,
    allowOutsideClick: false,
    allowEscapeKey: false,
    showCloseButton: true,
    onClose: () => { }
  });
}

confirmAlert(message, title): any {
  let confirm: any;
  confirm = {
    title: 'Confirmation',
    text: message,
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Ok',
    showCloseButton: true,
    backdrop: true,
    allowOutsideClick: false,
    allowEscapeKey: false
  }

  return confirm;
}

  setItemInMemory(key: string, value: any) {
    localStorage.setItem(key, value);
  }

  getItemFromMemory(key: string) {
    return localStorage.getItem(key);
  }

  removeItem(key: string) {
    localStorage.removeItem(key);
  }

}
