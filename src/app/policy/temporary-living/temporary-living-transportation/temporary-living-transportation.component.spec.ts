/* tslint:disable:no-unused-variable */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { TemporaryLivingTransportationComponent } from './temporary-living-transportation.component';

import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { RouterTestingModule } from '@angular/router/testing';
import { FormsModule, FormGroup, FormBuilder, Validators, ReactiveFormsModule} from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { NgSelectModule } from '@ng-select/ng-select';

describe('TemporaryLivingTransportationComponent', () => {
  let component: TemporaryLivingTransportationComponent;
  let fixture: ComponentFixture<TemporaryLivingTransportationComponent>;

  beforeEach(async() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule, FormsModule, ReactiveFormsModule, HttpClientModule, NgSelectModule],
      declarations: [ TemporaryLivingTransportationComponent ],
      providers: [PolicyService, CommonService, NavigationService, NgxUiLoaderService]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TemporaryLivingTransportationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
