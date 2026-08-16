import { TestBed } from '@angular/core/testing';

import { DuplicateHousingService } from './duplicate-housing.service';

describe('DuplicateHousingService', () => {
  let service: DuplicateHousingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DuplicateHousingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
