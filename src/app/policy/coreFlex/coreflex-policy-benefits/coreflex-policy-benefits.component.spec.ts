import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoreflexPolicyBenefitsComponent } from './coreflex-policy-benefits.component';

describe('CoreflexPolicyBenefitsComponent', () => {
  let component: CoreflexPolicyBenefitsComponent;
  let fixture: ComponentFixture<CoreflexPolicyBenefitsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CoreflexPolicyBenefitsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CoreflexPolicyBenefitsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
