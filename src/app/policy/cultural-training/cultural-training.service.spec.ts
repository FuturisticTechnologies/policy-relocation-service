import { TestBed } from '@angular/core/testing';

import { CulturalTrainingService } from './cultural-training.service';

describe('CulturalTrainingService', () => {
  let service: CulturalTrainingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CulturalTrainingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
