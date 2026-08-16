import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreTripRentalCarComponent } from './pre-trip-rental-car.component';

describe('PreTripRentalCarComponent', () => {
  let component: PreTripRentalCarComponent;
  let fixture: ComponentFixture<PreTripRentalCarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PreTripRentalCarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PreTripRentalCarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
