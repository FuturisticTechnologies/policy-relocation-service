import { NgModule } from '@angular/core';
//import { CommonModule, } from '@angular/common';
//import { BrowserModule  } from '@angular/platform-browser';
import { Routes, RouterModule } from '@angular/router';

import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { AuthComponent } from './auth/auth.component';
import { AuthGuard } from './auth/auth.guard';

const routes: Routes =[
  {
    path: 'login',
    component: AuthComponent
  },
  {
    path: '',
    redirectTo: 'viewPolicy',
    // canActivate: [AuthGuard],
    pathMatch: 'full',
  }, 
  {
    path: '',
    component: AdminLayoutComponent,
    canActivate: [AuthGuard],
    children: [{
      path: '',
      loadChildren: () => import('./layouts/admin-layout/admin-layout.module').then(m => m.AdminLayoutModule)
    }
  ]
  },
  { 
    path: 'policy', 
    loadChildren: () => import('./policy/policy.module').then(m => m.PolicyModule) 
  }];

@NgModule({
  imports: [
    //CommonModule,
    //BrowserModule,
    RouterModule.forRoot(routes)
  ],
  exports: [RouterModule],
  
})
export class AppRoutingModule { }
