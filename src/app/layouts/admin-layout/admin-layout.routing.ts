import { Routes } from '@angular/router';

import { ViewAllPoliciesComponent } from '@app/policy/view-all-policies/view-all-policies.component';

//Routes
export const AdminLayoutRoutes: Routes = [ 
    { path: 'viewPolicy',     component: ViewAllPoliciesComponent }
];
