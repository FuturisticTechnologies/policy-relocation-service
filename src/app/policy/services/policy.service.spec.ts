/* tslint:disable:no-unused-variable */

import { TestBed, async, inject } from '@angular/core/testing';
import { PolicyService } from './policy.service';
import { HttpClientModule } from '@angular/common/http';
import {HttpTestingController, HttpClientTestingModule} from '@angular/common/http/testing';
import { environment } from '@environments/environment';

describe('PolicyService', () => {
  let service: PolicyService;
  let httpTestingController: HttpTestingController;

  //let baseUrl = 'http://corpdevvl204.corp.aires.com:7005/policy/policy-api/';
  let baseUrl = environment.baseUrl;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule, HttpClientTestingModule],
      providers: [PolicyService]
    });

    service = TestBed.inject(PolicyService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  it('should create', inject([PolicyService], (service: PolicyService) => {
    expect(service).toBeTruthy();
  }));

  it('should return list of clients via getClientList by client id', () => {
    const dummyClients = [ {
      "companyId": 49211,
      "companyName":"AIRES-CIS-DEMO&'TEST(CLIENT)"
    }];    

    service.getClientList('49211').subscribe(data => {
      expect(data.length).toBe(1);
      expect(data).toEqual(dummyClients);      
    });

    const req = httpTestingController.expectOne(`${baseUrl + 'lightObject/companies/' + '49211'}`);
    expect(req.request.method).toBe('GET');
    req.flush(dummyClients);
    httpTestingController.verify();    
  });  

  it('should return list of clients via getClientList by client name', () => {
    const dummyClients = [ {
      "companyId":93015,
      "companyName":"AIRES INDIA ACCOUNT - BOA"
    }];    

    service.getClientList('aires%20india').subscribe(data => {
      expect(data.length).toBe(1);
      expect(data).toEqual(dummyClients);      
    });

    const req = httpTestingController.expectOne(`${baseUrl + 'lightObject/companies/' + 'aires%20india'}`);
    expect(req.request.method).toBe('GET');
    req.flush(dummyClients);
    httpTestingController.verify();    
  });

  it('should return general information via getGeneralInfo by corporation policy id', () => {
    const dummyGeneralInformation = {"corporationPolicyId":17280,"clientName":"AIRES-CIS-DEMO&'TEST(CLIENT)","clientId":49211,
    "policyName":"AMD Global Perm Transfer (one-way)","policyStatusCode":null,"policyType":null,"policyEffectiveDate":"2018-07-09",
    "policyEndDate":null,"tracingSet":"TRANSFER","employeeType":null,"homeOwnerType":null,
    "costEstimateRequired":"N","repaymentAgreementRequired":"Y","farGuidelineApply":"N",
    "benefitPackageType":null,"cappedPolicy":null,"lumpSumInternPolicy":null,"taxTreatment":null,
    "grossup":"Select one","taxAssistancePolicy":"No Withholding & No Gross Up","rtrInd":"N",
    "noReloPlannerInd":"N","assignmentTypes":null,"lsInternType":"N","springboardEnabledPolicyInd":"N",
    "expenseOnlyPolicyInd":"N","poiInd":"N","updatedBy":null,"createdBy":null,"expMgmtClient":null,
    "areReceiptsRequiredForReimbursement":null,"receiptOverTotalAmount":null,"receiptOverIndividualAmount":null,
    "expenseMgmtCurrency":null,"grossupApplied":null,"reimbursementApplied":null,"bankFeeQuestions":null,"currencyExchangeQuestions":null,
    "bankfeesMaxAmount":null,"bankfeesCurrency":null,"bankfeesGrossedUp":null,"bankfeesPaidBy":null,"bankfeesPaidByOther":null,
    "bankfeesComment":null,"currencyExchangeLossMaxAmount":null,"currencyExchangeLossCurrency":null,
    "currencyExchangeLossGrossedUp":null,"currencyExchangeLossPaidBy":null,"currencyExchangeLossPaidByOther":null,"currencyExchangeLossComment":null};    

    service.getGeneralInfo('17280').subscribe(data => {      
      expect(data).toEqual(dummyGeneralInformation);      
    });

    const req = httpTestingController.expectOne(`${baseUrl + 'loaded-general-info/' + '17280'}`);
    expect(req.request.method).toBe('GET');
    req.flush(dummyGeneralInformation);
    httpTestingController.verify();    
  });

  it('should return policy via getPolicy by corporation policy id', () => {
    const dummyPolicy = {"corporationPolicyId":14599,"generalInfo":{"corporationPolicyId":14599,"clientName":"AIRES-CIS-DEMO&'TEST(CLIENT)",
    "clientId":49211,"policyName":"Lump Sum with Grossup","policyStatusCode":"DRAFT","policyType":"USDOM","policyEffectiveDate":"2017-08-25",
    "policyEndDate":null,"tracingSet":"TRANSFER","employeeType":"BOTHDIFF","homeOwnerType":"BOTHDIFF","costEstimateRequired":"N",
    "repaymentAgreementRequired":"Y","farGuidelineApply":"N","benefitPackageType":"BUNDLE","cappedPolicy":"YES","lumpSumInternPolicy":null,
    "taxTreatment":"NONUSINP","grossup":"Select one","taxAssistancePolicy":"No Withholding & No Gross Up","rtrInd":"N","noReloPlannerInd":"N",
    "assignmentTypes":null,"lsInternType":"N","springboardEnabledPolicyInd":"N","expenseOnlyPolicyInd":"N","poiInd":"N","updatedBy":446,
    "createdBy":446,"expMgmtClient":"N","areReceiptsRequiredForReimbursement":null,"receiptOverTotalAmount":null,"receiptOverIndividualAmount":null,
    "expenseMgmtCurrency":null,"grossupApplied":null,"reimbursementApplied":null,"bankFeeQuestions":null,"currencyExchangeQuestions":null,
    "bankfeesMaxAmount":null,"bankfeesCurrency":null,"bankfeesGrossedUp":null,"bankfeesPaidBy":null,"bankfeesPaidByOther":null,"bankfeesComment":null,
    "currencyExchangeLossMaxAmount":null,"currencyExchangeLossCurrency":null,"currencyExchangeLossGrossedUp":null,"currencyExchangeLossPaidBy":null,
    "currencyExchangeLossPaidByOther":null,"currencyExchangeLossComment":null},"policyBenefitCategoryObject":{"autoLossBenefitInd":false,
    "compensationBenefitInd":false,"duplicateHousingBenefitInd":false,"finalMoveBenefitInd":false,"homeLeaveBenefitInd":false,
    "homePurchaseBenefitInd":false,"homeSaleBenefitInd":false,"houseHuntingBenefitInd":false,"immigrationBenefitInd":false,
    "langTrainBenefitInd":true,"culturalTrainBenefitInd":false,"oneTimePmtBenefitInd":false,"ongoingPmtBenefitInd":false,
    "propMgmtBenefitInd":false,"assignHousingBenefitInd":false,"tempLivingBenefitInd":false,"hhgBenefitInd":false,"usRentAssistBenefitInd":false,
    "expnMgmtBenefitInd":false,"preAcceptanceBenefitInd":false,"destinationServiceBenefitInd":false},"preAcceptanceService":null,"immigration":null,
    "houseHuntingTrip":null,"oneTimePayment":null,"ongoingPayment":null,"houseHoldGoods":null,"finalMove":null,"destinationServices":null,
    "languageTraining":null,"culturalTraining":null,"homeLeave":null,"homeSale":null,"propertyManagement":null,"duplicateHousing":null,
    "tempLiving":null,"assignmentHousingCompSpons":null,"homePurchase":null,"usRentalAssistance":null,"compensationService":null};    

    service.getPolicy('14599').subscribe(data => {      
      expect(data).toEqual(dummyPolicy);      
    });

    const req = httpTestingController.expectOne(`${baseUrl + 'get-policy/' + '14599'}`);
    expect(req.request.method).toBe('GET');
    req.flush(dummyPolicy);
    httpTestingController.verify();    
  });

  it('should return clone policy via getClonePolicy', () => {
    const dummyClonePolicy = {"corporationPolicyId":17455,"generalInfo":{"corporationPolicyId":17455,"clientName":"AIRES-CIS-DEMO&'TEST(CLIENT)",
    "clientId":49211,"policyName":"SP32 Current Employee - Non US Domestic","policyStatusCode":null,"policyType":"USDOM","policyEffectiveDate":"2019-02-08",
    "policyEndDate":null,"tracingSet":"TRANSFER","employeeType":"BOTHDIFF","homeOwnerType":"BOTHDIFF","costEstimateRequired":"N","repaymentAgreementRequired":"Y",
    "farGuidelineApply":"N","benefitPackageType":"BUNDLE","cappedPolicy":"YES","lumpSumInternPolicy":null,"taxTreatment":null,
    "grossup":"Select one","taxAssistancePolicy":"No Withholding & No Gross Up","rtrInd":"N","noReloPlannerInd":"N","assignmentTypes":null,
    "lsInternType":"N","springboardEnabledPolicyInd":"N","expenseOnlyPolicyInd":"N","poiInd":"N","updatedBy":null,"createdBy":null,
    "expMgmtClient":"N","areReceiptsRequiredForReimbursement":null,"receiptOverTotalAmount":null,"receiptOverIndividualAmount":null,
    "expenseMgmtCurrency":null,"grossupApplied":null,"reimbursementApplied":null,"bankFeeQuestions":null,"currencyExchangeQuestions":null,
    "bankfeesMaxAmount":null,"bankfeesCurrency":null,"bankfeesGrossedUp":null,"bankfeesPaidBy":null,"bankfeesPaidByOther":null,"bankfeesComment":null,
    "currencyExchangeLossMaxAmount":null,"currencyExchangeLossCurrency":null,"currencyExchangeLossGrossedUp":null,"currencyExchangeLossPaidBy":null,
    "currencyExchangeLossPaidByOther":null,"currencyExchangeLossComment":null},"policyBenefitCategoryObject":{"autoLossBenefitInd":false,
    "compensationBenefitInd":false,"duplicateHousingBenefitInd":false,"finalMoveBenefitInd":false,"homeLeaveBenefitInd":false,
    "homePurchaseBenefitInd":false,"homeSaleBenefitInd":false,"houseHuntingBenefitInd":false,"immigrationBenefitInd":true,
    "langTrainBenefitInd":true,"culturalTrainBenefitInd":true,"oneTimePmtBenefitInd":false,"ongoingPmtBenefitInd":false,
    "propMgmtBenefitInd":false,"assignHousingBenefitInd":false,"tempLivingBenefitInd":true,"hhgBenefitInd":false,
    "usRentAssistBenefitInd":false,"expnMgmtBenefitInd":false,"preAcceptanceBenefitInd":false,"destinationServiceBenefitInd":false},
    "preAcceptanceService":null,"immigration":null,"houseHuntingTrip":null,"oneTimePayment":null,"ongoingPayment":null,"houseHoldGoods":null,
    "finalMove":null,"destinationServices":null,"languageTraining":{"languageTrainingEmployee":true,"languageTrainingEmployeeEmpTypeInd":false,
    "languageTrainingEmployeeHomeTypeInd":false,"languageTrainingEmployeeList":[{"differType":null,"benefitNotAuthorized":false,"employeeMaxNoOfHours":2,
    "employeeGrossedUp":"Y","employeePaidBy":"AIRES","employeePaidByOther":null,"employeeCoreOrFlexBenefit":null,"employeeComment":""}],
    "languageTrainingFamily":true,"languageTrainingFamilyEmpTypeInd":false,"languageTrainingFamilyHomeTypeInd":false,
    "languageTrainingFamilyList":[{"differType":null,"benefitNotAuthorized":false,"familyMaxNoOfHoursPerPerson":null,"familyMaxNoOfHoursPerFamily":null,
    "familyGrossedUp":"N","familyPaidBy":"AIRES","familyPaidByOther":null,"familyCoreOrFlexBenefit":null,"familyComment":null}],
    "languageTrainingComment":null},"culturalTraining":{"culturalTrainingEmployee":true,"culturalTrainingEmployeeEmpTypeInd":false,
    "culturalTrainingEmployeeHomeTypeInd":false,"culturalTrainingEmployeeList":[{"differType":null,"benefitNotAuthorized":false,"employeeNoOfDays":"1 day",
    "employeeNoOfDaysOther":null,"employeeGrossedUp":"Y","employeePaidBy":"AIRES","employeePaidByOther":null,"employeeCoreOrFlex":null,"employeeComment":""}],
    "culturalTrainingFamily":true,"culturalTrainingFamilyEmpTypeInd":false,"culturalTrainingFamilyHomeTypeInd":false,
    "culturalTrainingFamilyList":[{"differType":null,"benefitNotAuthorized":false,"familyNoOfDays":"1/2 day","familyNoOfDaysOther":null,"familyGrossedUp":"N",
    "familyPaidBy":"CLIENT","familyPaidByOther":null,"familyCoreOrFlex":null,"familyComment":null}],"culturalTrainingComment":null},
    "homeLeave":null,"homeSale":null,"propertyManagement":null,"duplicateHousing":null,"tempLiving":{"lodging":true,"lodgingEmpTypeInd":false,
    "lodgingHomeTypeInd":false,"tempLivingLodgingList":[{"differType":null,"benefitNotAuthorized":false,"tempNoOfDays":2,"maxAmount":null,
    "flatAmount":null,"detail":null,"tempCurrency":"USD","tempGrossedUp":"Y","tempPaidBy":"AIRES","tempPaidByOther":null,"tempComment":null,
    "tempCoreOrFlexBenefit":null}],"meals":true,"mealsEmpTypeInd":false,"mealsHomeTypeInd":false,
    "tempLivingMealsList":[{"differType":null,"benefitNotAuthorized":false,"mealsNoOfDays":4,"types":null,"maxAmount":null,"mealsMaxAmountTransferee":null,
    "mealsMaxAmountOtherAdults":null,"mealsMaxAmountChildren":null,"mealsTransCurrency":null,"mealsAdultCurrency":null,"mealsChildCurrency":null,
    "mealsTransfereeDetail":null,"mealsAdultDetail":null,"mealsChildDetail":null,"mealsGrossedUp":"N","mealsPaidBy":"AIRES","mealsPaidByOther":null,
    "mealsComment":null,"mealsCoreOrFlexBenefit":null}],"tranportation":true,"tranportationEmpTypeInd":false,"tranportationHomeTypeInd":false,
    "tempLivingTranportationList":[{"differType":null,"benefitNotAuthorized":false,"transportationNoOfDays":2,
    "transportationType":["RENTAL"],"transportationTypeOther":null,"transportationGrossedUp":"N","transportationPaidBy":"AIRES",
    "transportationPaidByOther":null,"transportationCoreOrFlexBenefit":null,"transportationComment":null}],"tempLivingComment":null},
    "assignmentHousingCompSpons":null,"homePurchase":null,"usRentalAssistance":null,"compensationService":null};    

    service.getClonePolicy('14635', '17455').subscribe(data => {      
      expect(data).toEqual(dummyClonePolicy);      
    });

    const req = httpTestingController.expectOne(`${baseUrl + 'clone-policy/from/' + '14635' + '/to/' + '17455'}`);
    expect(req.request.method).toBe('GET');
    req.flush(dummyClonePolicy);
    httpTestingController.verify();    
  });
});
