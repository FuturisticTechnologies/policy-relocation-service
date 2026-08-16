import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoreFlexPolicySetupComponent } from './core-flex-policy-setup.component';

describe('CoreFlexPolicySetupComponent', () => {
  let component: CoreFlexPolicySetupComponent;
  let fixture: ComponentFixture<CoreFlexPolicySetupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CoreFlexPolicySetupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CoreFlexPolicySetupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
