import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  currentUser = { name: "Pradeep", isLoggedIn: false, password: "", empId: null }
  private userSubject = new BehaviorSubject<any>(this.currentUser);
  user = this.userSubject.asObservable();

  // UserList 01/27/2021
  userList = [
    { name: 'JKONKLE', password: 'RELONETNG', empId: 446 },
    { name: 'USER1', password: 'RELONETNG', empId: 2 },
    { name: 'USER2', password: 'RELONETNG', empId: 3 },
    { name: 'USER3', password: 'RELONETNG', empId: 4 },
    { name: 'USER4', password: 'RELONETNG', empId: 5 },
    { name: 'USER5', password: 'RELONETNG', empId: 6 },
    { name: 'CKITTS', password: 'CKITTS', empId: 45 },
    { name: 'KBRIAN', password: 'KBRIAN', empId: 958 },
    { name: 'AKARNS', password: 'AKARNS', empId: 1849 },
    { name: 'BHATFIELD', password: 'BHATFIELD', empId: 2078 }
  ];

  constructor(private router: Router, private http: HttpClient) { }

  public get userValue(): any {
    return this.userSubject.value;
  }

  getUser(): any {
    return JSON.parse(sessionStorage.getItem('user'));
  }

  login(username, password) {
    this.currentUser.isLoggedIn = true;
    this.currentUser.name = username;
    this.currentUser.password = password;
    
    this.userList.map((res) => {
      if(res.name === username.toUpperCase() && res.password === password.toUpperCase()) {
        this.currentUser.empId = res.empId;
      }
    });

    sessionStorage.setItem('user', JSON.stringify(this.currentUser));

    //New Code 01/27/2021
    var result = this.userList.filter(function(value){      
      return value.name === username.toUpperCase() && value.password === password.toUpperCase();
    });

    //Old Code
    // if (this.currentUser.name.toUpperCase() === 'JKONKLE' && this.currentUser.password.toUpperCase() === 'RELONETNG') {
    //   this.userSubject.next(this.currentUser);
    //   console.log(this.currentUser);
    //   return true;
    // }

    //New Code 01/27/2021
    if (result && result.length > 0) {
      this.userSubject.next(this.currentUser);
      console.log(this.currentUser);
      return true;
    }
  }

  logout() {
    this.currentUser.isLoggedIn = false;
    this.currentUser.name = "";
    this.userSubject.next(this.currentUser);
  }
}
