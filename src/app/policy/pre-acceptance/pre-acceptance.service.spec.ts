import { TestBed } from '@angular/core/testing';

import { PreAcceptanceService } from './pre-acceptance.service';

describe('PreAcceptanceService', () => {
  let service: PreAcceptanceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PreAcceptanceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
