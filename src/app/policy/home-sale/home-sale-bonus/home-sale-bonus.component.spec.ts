import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeSaleBonusComponent } from './home-sale-bonus.component';

import { PolicyService, NavigationService } from '@app/policy/services';
import { CommonService } from '@app/core/commonServices/common.service';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { RouterTestingModule } from '@angular/router/testing';
import { FormsModule, FormGroup, FormBuilder, Validators, ReactiveFormsModule} from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { NgSelectModule } from '@ng-select/ng-select';

describe('HomeSaleBonusComponent', () => {
  let component: HomeSaleBonusComponent;
  let fixture: ComponentFixture<HomeSaleBonusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, FormsModule, ReactiveFormsModule, HttpClientModule, NgSelectModule],
      declarations: [ HomeSaleBonusComponent ],
      providers: [PolicyService, CommonService, NavigationService, NgxUiLoaderService]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HomeSaleBonusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
