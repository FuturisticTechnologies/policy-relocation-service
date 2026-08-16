import { TestBed } from '@angular/core/testing';

import { HomeLeaveService } from './home-leave.service';

describe('HomeLeaveService', () => {
  let service: HomeLeaveService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HomeLeaveService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
