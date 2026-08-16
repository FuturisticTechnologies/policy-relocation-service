import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// Shared Module
import { SharedModule } from '@app/shared/shared.module';

// Third Party Module
import { NgSelectModule } from '@ng-select/ng-select';
import { JwPaginationModule } from 'jw-angular-pagination';

// Policy Routing
import { PolicyRoutingModule } from './policy-routing.module';

// User Defined Components
import {
  PolicyContainerComponent, GeneralInformationComponent, CompensationServicesComponent,
  DuplicateHousingComponent, FinalMoveComponent, HomeLeaveComponent, HomePurchaseComponent,
  HomeSaleComponent, HostLocationServicesComponent, HouseHuntingTripComponent,
  ImmigrationComponent, LanguageTrainingComponent, CulturalTrainingComponent, OneTimePaymentsReimbComponent,
  OngoingPaymentsReimbComponent, PropertyManagementComponent, AssignmentHousingComponent,
  TemporaryLivingComponent, HouseholdGoodsComponent, UsRentalAssitanceComponent, AiresExpenseMgtServiceComponent,
  CreateNewPolicyComponent, PolicyBenefitCategoryComponent, ViewAllPoliciesComponent, PolicyMenuComponent,
  PolicyHeaderComponent, BaseComponent, PreAcceptanceComponent, DialogOverviewComponent } from '@app/policy';
  

import { EmployeeComponent, FamilyComponent } from '@app/policy/language-training';
import { CandidateSelectionComponent, PreTripTransportationComponent, PreTripLodgingComponent, PreTripMealsComponent } from '@app/policy/pre-acceptance';
import { CulturalEmployeeComponent, CulturalFamilyComponent } from '@app/policy/cultural-training';
import { BonusComponent, PointsComponent, ClosingCostsComponent, InspectionsComponent,
  MortgageDifferentialsComponent, MortgageSubsidyComponent } from '@app/policy/home-purchase';
import { ImmigrationFeesComponent, ImmigrationTravelComponent } from '@app/policy/immigration';
import { TransporationComponent, MealsComponent, LodgingComponent } from '@app/policy/home-leave';
import { DuplicateHousingChildComponent } from '@app/policy/duplicate-housing';

// Sub Benefit Components for Host Location Service
import { AirportPickupComponent, AutoTourComponent, AutoRentalComponent, ConciergeServiceComponent, DepartureServiceComponent,
  FurnitureRentalComponent, HealthClubDuesComponent, SchoolSearchComponent, SettlingInServicesComponent,
  TransitionAssistanceProgramComponent, TutionAndEducationComponent } from '@app/policy/host-location-services';

// Sub Benefits Components for Compensation Service
import { AllowanceUpdateComponent, BalanceSheetsComponent, CostEstimateWithTaxComponent, CostEstimateWithoutTaxComponent,
GlobalDataCollectionComponent, LetterOfAssignmentComponent, PayrollInstructionsComponent} from '@app/policy/compensation-services';

// User Defined Services
import { PolicyService, NavigationService } from '@app/policy/services';
import { PolicyBenefitCategoryService} from '@app/policy/policy-benefit-category/policy-benefit-category.service';

import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { FinalTransportationComponent, FinalLodgingComponent, FinalMealsComponent } from '@app/policy/final-move';
import { TemporaryLivingLodgingComponent, TemporaryLivingMealsComponent, TemporaryLivingTransportationComponent } from '@app/policy/temporary-living';
import { TripTransportationComponent, TripLodgingComponent, TripMealsComponent } from '@app/policy/house-hunting-trip';


import { DiretReimbursementWithGrossUpComponent, DiretReimbursementWithOutGrossUpComponent, 
        BvoComponent, MarketingAssistanceComponent, LossOnSaleComponent, HomeSaleBonusComponent, GboComponent} from '@app/policy/home-sale';

import { MiscRelocationComponent, LumpSumComponent, LeaseBreakComponent, ApplianceAllowanceComponent,
        AutoRegistrationComponent, OtherOnetimePaymentComponent, AutoLossOnSaleComponent } from '@app/policy/one-time-payments-reimb';
import { PropertyManagementChildComponent } from '@app/policy/property-management';

import { ColaComponent, PerDiemComponent, MobilityPremiumComponent, TransportationAllowanceComponent, HousingAllowanceComponent,
  HomeMaintenanceAllowanceComponent, FurnitureAllowanceComponent, HardshipAllowanceComponent, BankingAllowanceComponent,
  AtSeaAllowanceComponent, CommuterAllowanceComponent, DifferentialAllowanceComponent, GoodsServicesAllowanceComponent,
  HomeLeaveAllowanceComponent, HomeRetentionAllowanceComponent, HousekeepingAllowanceComponent, UtilityAllowanceComponent,
  OtherOngoingAllowanceComponent } from '@app/policy/ongoing-payments-reimb';

import { AirShipmentComponent,  AutoShipmentComponent, DiscardAndDonateComponent, HouseholdGoodsInsuranceComponent,
        InternationalMoverShipmentComponent, NonUsInlandShipmentComponent, PermanantStorageComponent,
        PetShipmentComponent, SeaShipmentComponent, SelfMoveComponent, UsDomensticVanlineShipmentComponent } from '@app/policy/household-goods';

import { FeeChildComponent, SecurityChildComponent, HousingChildComponent } from '@app/policy/assignment-housing';
import { RentalTourComponent, FinderFeeComponent } from '@app/policy/us-rental-assitance';

import { AiresExpenseComponent, BankFeesComponent, CurrencyExchangeLossComponent } from '@app/policy/aires-expense-mgt-service';
import { ImmigrationService } from '@app/policy/immigration/immigration.service';

//coreflex component
import { CoreflexPolicyBenefitsComponent,FlexPreAcceptanceComponent,OtherBenefitsComponent, 
  BenefitSummaryComponent, CoreFlexPolicySetupComponent,CustomBundleComponent, TransfereePreviewComponent,FlexFinalMoveComponent } from '@app/policy/coreFlex';
import { CoreflexTabComponent } from '@app/policy/coreFlex/coreflex-common/coreflex-tab/coreflex-tab.component';
import { CommonBenefitHeaderComponent } from '@app/policy/coreFlex/coreflex-common/common-benefit-header/common-benefit-header.component';
import { PreTripRentalCarComponent } from './pre-acceptance/pre-trip-rental-car/pre-trip-rental-car.component';



// Constants
const MAIN_COMPONENTS = [
  PolicyContainerComponent,
  PolicyMenuComponent,
  PolicyHeaderComponent
];

const COREFLEX_POLICY_COMPONENTS = [
  CoreflexPolicyBenefitsComponent,
  CoreflexTabComponent,
  PreAcceptanceComponent,
  FlexPreAcceptanceComponent,
  CommonBenefitHeaderComponent,
  OtherBenefitsComponent,
  BenefitSummaryComponent,
  CoreFlexPolicySetupComponent,
  CustomBundleComponent,
  TransfereePreviewComponent,
  FlexFinalMoveComponent
];

const POLICY_COMPONENTS = [
    BaseComponent,
    GeneralInformationComponent,
    CompensationServicesComponent,
    DuplicateHousingComponent,
    FinalMoveComponent,
    HomeLeaveComponent,
    HomePurchaseComponent,
    HomeSaleComponent,
    HostLocationServicesComponent,
    HouseHuntingTripComponent,
    ImmigrationComponent,
    LanguageTrainingComponent,
    CulturalTrainingComponent,
    OneTimePaymentsReimbComponent,
    OngoingPaymentsReimbComponent,
    PropertyManagementComponent,
    AssignmentHousingComponent,
    TemporaryLivingComponent,
    HouseholdGoodsComponent,
    UsRentalAssitanceComponent,
    AiresExpenseMgtServiceComponent,
    CreateNewPolicyComponent,
    PolicyBenefitCategoryComponent,
    ViewAllPoliciesComponent,
    PreAcceptanceComponent,
    DialogOverviewComponent
  ];

const LANGUAGE_TRAINING = [
  EmployeeComponent,
  FamilyComponent
];

const HOST_LOCATION_SERVICE = [
  AirportPickupComponent,
  AutoTourComponent,
  AutoRentalComponent,
  ConciergeServiceComponent,
  DepartureServiceComponent,
  FurnitureRentalComponent,
  HealthClubDuesComponent,
  SchoolSearchComponent,
  SettlingInServicesComponent,
  TransitionAssistanceProgramComponent,
  TutionAndEducationComponent
];

const PRE_ACCEPTANCE_SERVICE = [
  CandidateSelectionComponent,
  PreTripTransportationComponent,
  PreTripLodgingComponent,
  PreTripMealsComponent
];

const CULTURAL_TRAINING = [
  CulturalEmployeeComponent,
  CulturalFamilyComponent
];

const HOME_PURCHASE = [
  BonusComponent,
  PointsComponent,
  ClosingCostsComponent,
  InspectionsComponent,
  MortgageDifferentialsComponent,
  MortgageSubsidyComponent
];
const IMMIGRATION = [
  ImmigrationFeesComponent, 
  ImmigrationTravelComponent
];

const HOME_LEAVE = [
  TransporationComponent, 
  MealsComponent, 
  LodgingComponent
];

const COMPENSATION_SERVICES = [
  AllowanceUpdateComponent, 
  BalanceSheetsComponent, 
  CostEstimateWithTaxComponent, 
  CostEstimateWithoutTaxComponent,
  GlobalDataCollectionComponent, 
  LetterOfAssignmentComponent, 
  PayrollInstructionsComponent
];

const FINAL_MOVE = [
  FinalTransportationComponent,
  FinalLodgingComponent,
  FinalMealsComponent
];

const DUPLICATE_HOUSING = [
  DuplicateHousingChildComponent
];

const TEMPORARY_LIVING = [
  TemporaryLivingLodgingComponent, 
  TemporaryLivingMealsComponent, 
  TemporaryLivingTransportationComponent
];

const HOUSE_HUNTING_TRIP = [
  TripTransportationComponent,
  TripLodgingComponent,
  TripMealsComponent
];

const HOME_SALE_COMPONENTS = [
  DiretReimbursementWithGrossUpComponent,
  DiretReimbursementWithOutGrossUpComponent,
  GboComponent,
  BvoComponent,
  MarketingAssistanceComponent,
  LossOnSaleComponent,
  HomeSaleBonusComponent
];

const ONETIME_PAYMENT = [
  MiscRelocationComponent,
  LumpSumComponent,
  LeaseBreakComponent,
  ApplianceAllowanceComponent,
  AutoRegistrationComponent,
  OtherOnetimePaymentComponent,
  AutoLossOnSaleComponent
];

const PROPERTY_MANAGEMENT = [
  PropertyManagementChildComponent
];

const ONGOING_PAYMENT = [
  ColaComponent,
  PerDiemComponent,
  MobilityPremiumComponent,
  TransportationAllowanceComponent,
  HousingAllowanceComponent,
  HomeMaintenanceAllowanceComponent,
  FurnitureAllowanceComponent,
  HardshipAllowanceComponent,
  BankingAllowanceComponent,
  AtSeaAllowanceComponent,
  CommuterAllowanceComponent,
  DifferentialAllowanceComponent,
  GoodsServicesAllowanceComponent,
  HomeLeaveAllowanceComponent,
  HomeRetentionAllowanceComponent,
  HousekeepingAllowanceComponent,
  UtilityAllowanceComponent,
  OtherOngoingAllowanceComponent
];

const HOUSEHOLD_GOODS = [
  AirShipmentComponent,  
  AutoShipmentComponent, 
  DiscardAndDonateComponent, 
  HouseholdGoodsInsuranceComponent,
  InternationalMoverShipmentComponent, 
  NonUsInlandShipmentComponent, 
  PermanantStorageComponent,
  PetShipmentComponent, 
  SeaShipmentComponent, 
  SelfMoveComponent, 
  UsDomensticVanlineShipmentComponent
];

const ASSIGNMENT_HOUSING = [
  FeeChildComponent,
  SecurityChildComponent,
  HousingChildComponent
];

const AIRES_EXPENSE_MGT = [
  AiresExpenseComponent,
  BankFeesComponent,
  CurrencyExchangeLossComponent
];

const US_RENTAL_ASSISTANCE = [
  RentalTourComponent,
  FinderFeeComponent
];
@NgModule({
  declarations: [
    ...MAIN_COMPONENTS,
    ...POLICY_COMPONENTS,
    ...LANGUAGE_TRAINING,
    ...HOST_LOCATION_SERVICE,
    ...PRE_ACCEPTANCE_SERVICE,
    ...CULTURAL_TRAINING,
    ...HOME_PURCHASE,  
    ...IMMIGRATION,
    ...HOME_LEAVE,
    ...COMPENSATION_SERVICES,
    ...FINAL_MOVE,
    ...DUPLICATE_HOUSING,
    ...TEMPORARY_LIVING,
    ...HOUSE_HUNTING_TRIP,
    ...HOME_SALE_COMPONENTS,
    ...ONETIME_PAYMENT,
    ...PROPERTY_MANAGEMENT,
    ...ONGOING_PAYMENT,
    ...HOUSEHOLD_GOODS,
    ...ASSIGNMENT_HOUSING,
    ...AIRES_EXPENSE_MGT,
    ...US_RENTAL_ASSISTANCE,
    ...COREFLEX_POLICY_COMPONENTS,
    PreTripRentalCarComponent,
    
  ],
  imports: [
    CommonModule,
    SharedModule,
    NgSelectModule,
    PolicyRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    MatSlideToggleModule,
    JwPaginationModule
  ],
  providers: [
    PolicyService,
    NavigationService,
    PolicyBenefitCategoryService,
    ImmigrationService
  ],
  entryComponents: [DialogOverviewComponent]
})
export class PolicyModule { }
