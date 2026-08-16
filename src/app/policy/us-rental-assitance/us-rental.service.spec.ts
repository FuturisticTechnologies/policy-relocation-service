import { TestBed } from '@angular/core/testing';

import { UsRentalService } from './us-rental.service';

describe('UsRentalService', () => {
  let service: UsRentalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UsRentalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
