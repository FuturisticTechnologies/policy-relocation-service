import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { first } from 'rxjs/operators';
import { LoginService } from 'app/services/login.service';
import { BehaviorSubject } from 'rxjs';

@Component({
    selector: 'app-auth',
    templateUrl: './auth.component.html',
    styleUrls: ['./auth.component.css']
})
export class AuthComponent {

    loginForm: FormGroup;
    loading = false;
    submitted = false;
    returnUrl: string;
    loggedIn = false;
    constructor(
        private formBuilder: FormBuilder,
        private route: ActivatedRoute,
        private router: Router,
        private loginService: LoginService,

    ) {
        //redirect to home if already logged in
        // if (this.loginService.userValue) {
        //     this.router.navigate(['/']);
        // }
    }

    ngOnInit() {
        // get return url from route parameters or default to '/'
        this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
    }

    onLogin(form: NgForm) {
        this.login(form);
        form.reset();
    }

    // incase authentication via service
    login(form) {
        const status = this.loginService.login(form.value.username, form.value.password);
        if (status) {
            this.router.navigate([this.returnUrl]);
    }
        else {
            return;
        }
    }

}