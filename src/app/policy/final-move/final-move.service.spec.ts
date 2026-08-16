import { TestBed } from '@angular/core/testing';

import { FinalMoveService } from './final-move.service';

describe('FinalMoveService', () => {
  let service: FinalMoveService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FinalMoveService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
