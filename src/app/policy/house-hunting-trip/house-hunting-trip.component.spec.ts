import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HouseHuntingTripComponent } from './house-hunting-trip.component';

import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { RouterTestingModule } from '@angular/router/testing';
import { FormsModule, FormGroup, FormBuilder, Validators, ReactiveFormsModule} from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

describe('HouseHuntingTripComponent', () => {
  let component: HouseHuntingTripComponent;
  let fixture: ComponentFixture<HouseHuntingTripComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, FormsModule, ReactiveFormsModule, HttpClientModule],
      declarations: [ HouseHuntingTripComponent ],
      providers: [PolicyService, CommonService, NavigationService, NgxUiLoaderService]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HouseHuntingTripComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
