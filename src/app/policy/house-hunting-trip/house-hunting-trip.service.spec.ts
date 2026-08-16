import { TestBed } from '@angular/core/testing';

import { HouseHuntingTripService } from './house-hunting-trip.service';

describe('HouseHuntingTripService', () => {
  let service: HouseHuntingTripService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HouseHuntingTripService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
