import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommonBenefitHeaderComponent } from './common-benefit-header.component';

describe('CommonBenefitHeaderComponent', () => {
  let component: CommonBenefitHeaderComponent;
  let fixture: ComponentFixture<CommonBenefitHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CommonBenefitHeaderComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CommonBenefitHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
