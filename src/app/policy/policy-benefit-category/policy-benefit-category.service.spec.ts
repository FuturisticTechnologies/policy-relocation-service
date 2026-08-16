/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { PolicyBenefitCategoryService } from './policy-benefit-category.service';

import { HttpClientModule } from '@angular/common/http';
import {HttpTestingController, HttpClientTestingModule} from '@angular/common/http/testing';
import { environment } from '@environments/environment';

describe('Service: PolicyBenefitCategory', () => {
  let service: PolicyBenefitCategoryService;
  let httpTestingController: HttpTestingController;

  let baseUrl = environment.apiBaseUrl;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule, HttpClientTestingModule],
      providers: [PolicyBenefitCategoryService]
    });

    service = TestBed.inject(PolicyBenefitCategoryService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  it('should create', inject([PolicyBenefitCategoryService], (service: PolicyBenefitCategoryService) => {
    expect(service).toBeTruthy();
  }));

  it('should return 404 error if policy benefits configy does not exists', () => {
    const dummyResponse = {
      "data": null,
      "message": [
        "Record does not exist."
      ]
    };    

    service.getBenefitsConfig(19360, 1).subscribe(response => {
      expect(response.message.length).toBe(1);
      expect(response).toEqual(dummyResponse);       
    });

    const req = httpTestingController.expectOne(`${baseUrl + '/policies/19360/benefits/1'}`);
    expect(req.request.method).toBe('GET');
    req.flush(dummyResponse);
    httpTestingController.verify();    
  });
});
