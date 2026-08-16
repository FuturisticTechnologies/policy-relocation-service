import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

// Angular Mat Controls
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatRippleModule } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import {CdkTableModule} from '@angular/cdk/table';

// Custom Directives
import { DecimalNumberDirective, NumericDirective, NoSpaceDirective, InvalidControlScrollDirective, CharCountDirective } from '@app/shared/directives';

// User Defined Components
import { FooterComponent } from '@app/shared/components/footer/footer.component';
import { NavbarComponent } from '@app/shared/components/navbar/navbar.component';
import { SidebarComponent } from '@app/shared/components/sidebar/sidebar.component';


@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    MatButtonModule,
    MatRippleModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatTooltipModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatTabsModule,
    MatSlideToggleModule,    
  ],
  declarations: [
    FooterComponent,
    NavbarComponent,
    SidebarComponent,
    DecimalNumberDirective,
    NumericDirective,
    NoSpaceDirective,
    InvalidControlScrollDirective,
    CharCountDirective,
  ],
  exports: [
    FooterComponent,
    NavbarComponent,
    SidebarComponent,
    MatButtonModule,
    MatRippleModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatTooltipModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatTabsModule,
    DecimalNumberDirective,
    NumericDirective,
    NoSpaceDirective,
    InvalidControlScrollDirective,
    CharCountDirective,
  ]
})
export class SharedModule { }
