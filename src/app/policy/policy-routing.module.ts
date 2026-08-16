import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

// User Defined Components
import {
  PolicyContainerComponent, GeneralInformationComponent, CompensationServicesComponent,
  DuplicateHousingComponent, FinalMoveComponent, HomeLeaveComponent, HomePurchaseComponent,
  HomeSaleComponent, HostLocationServicesComponent, HouseHuntingTripComponent,
  ImmigrationComponent, LanguageTrainingComponent, CulturalTrainingComponent, OneTimePaymentsReimbComponent,
  OngoingPaymentsReimbComponent, PropertyManagementComponent, AssignmentHousingComponent,
  TemporaryLivingComponent, HouseholdGoodsComponent, UsRentalAssitanceComponent, AiresExpenseMgtServiceComponent,
  CreateNewPolicyComponent, PolicyBenefitCategoryComponent, ViewAllPoliciesComponent, PreAcceptanceComponent,
  } from '@app/policy';

//coreflex User Defined component
import {
  CoreflexPolicyBenefitsComponent, FlexPreAcceptanceComponent, OtherBenefitsComponent, BenefitSummaryComponent, 
  CoreFlexPolicySetupComponent, CustomBundleComponent, TransfereePreviewComponent,FlexFinalMoveComponent
} from '@app/policy/coreFlex';

const routes: Routes = [
  {
    path: 'create',
    component: PolicyContainerComponent,
    children: [
     {
       path: '',
      component: CreateNewPolicyComponent
     }
    ]
  },
  {
    path: 'view',
    component: PolicyContainerComponent,
    children: [
      {
        path: '',
       component: ViewAllPoliciesComponent
      }
     ]
  },
  {
    path: 'edit',
    component: PolicyContainerComponent,
    children: [
      {
        path: 'generalinfo',
        component: GeneralInformationComponent
      },
      {
        path: 'policybenefits',
        component: PolicyBenefitCategoryComponent
      },
      {
        path: 'COMPENSATION',
        component: CompensationServicesComponent
      },
      {
        path: 'DUPLICATEHOUSING',
        component: DuplicateHousingComponent
      },
      {
        path: 'FINALMOVE',
        component: FinalMoveComponent
      },
      {
        path: 'HOMELEAVE',
        component: HomeLeaveComponent
      },
      {
        path: 'HOMEPURCHASE',
        component: HomePurchaseComponent
      },
      {
        path: 'HOMESALE',
        component: HomeSaleComponent
      },
      {
        path: 'DESTSERVICE',
        component: HostLocationServicesComponent
      },
      {
        path: 'HOUSEHUNTING',
        component: HouseHuntingTripComponent
      },
      {
        path: 'IMMIGRATION',
        component: ImmigrationComponent
      },
      {
        path: 'LANGTRAIN',
        component: LanguageTrainingComponent
      },
      {
        path: 'CULTURALTRAIN',
        component: CulturalTrainingComponent
      },
      {
        path: 'ONETIMEPMT',
        component: OneTimePaymentsReimbComponent
      },
      {
        path: 'ONGOINGPMT',
        component: OngoingPaymentsReimbComponent
      },
      {
        path: 'PROPMGMT',
        component: PropertyManagementComponent
      },
      {
        path: 'ASSIGNHOUSING',
        component: AssignmentHousingComponent
      },
      {
        path: 'TEMPLIVING',
        component: TemporaryLivingComponent
      },
      {
        path: 'HHG',
        component: HouseholdGoodsComponent
      },
      {
        path: 'USRENTASSIST',
        component: UsRentalAssitanceComponent
      },
      {
        path: 'expnMgmtBenefitInd',
        component: AiresExpenseMgtServiceComponent
      },
      {
        path: 'PREACCEPTANCE',
        component: PreAcceptanceComponent
      }
    ]
  },
  {
    path: 'coreflex/transfereePreview',
    component: TransfereePreviewComponent,
  },
  {
    path: 'coreflex',
    component: PolicyContainerComponent,
    children: [
      {
        path: 'view',
        children: [
          {
            path: '',
            component: ViewAllPoliciesComponent
          }
        ]
      },
      {
        path: 'edit',
        children: [
          {
            path: 'generalinfo',
            component: GeneralInformationComponent
          },
          {
            path: 'policybenefits',
            component: CoreflexPolicyBenefitsComponent,
          },
          {
            path: 'TEMPLIVING',
            component: FlexPreAcceptanceComponent,
          },
          {
            path: 'HOMESALE',
            component: FlexPreAcceptanceComponent,
          },
          {
            path: 'HOUSEHUNTING',
            component: FlexPreAcceptanceComponent,
          },
          {
            path: 'ASSIGNHOUSING',
            component: FlexPreAcceptanceComponent,
          },
          {
            path: 'HOMEPURCHASE',
            component: FlexPreAcceptanceComponent,
          },
          {
            path: 'HOMELEAVE',
            component: FlexPreAcceptanceComponent,
          },
          {
            path: 'AutoShipment',
            component: FlexPreAcceptanceComponent,
          },
          {
            path: 'DUPLICATEHOUSING',
            component: FlexPreAcceptanceComponent,
          },
          {
            path: 'HHG',
            component: FlexPreAcceptanceComponent,
          },
          {
            path: 'PROPMGMT',
            component: FlexPreAcceptanceComponent,
          },
          {
            path: 'FINALMOVE',
            component: FlexFinalMoveComponent,
          },
          {
            path: 'USRENTASSIST',
            component: FlexPreAcceptanceComponent,
          },
          {
            path: 'ONETIMEPMT',
            component: FlexPreAcceptanceComponent,
          },
          {
            path: 'COMPENSATION',
            component: FlexPreAcceptanceComponent,
          },
          {
            path: 'DESTSERVICE',
            component: FlexPreAcceptanceComponent,
          },
          {
            path: 'ONGOINGPMT',
            component: FlexPreAcceptanceComponent,
          },
          {
            path: 'IMMIGRATION',
            component: FlexPreAcceptanceComponent,
          },
          {
            path: 'LANGTRAIN',
            component: FlexPreAcceptanceComponent,
          },
          {
            path: 'PREACCEPTANCE',
            component: FlexPreAcceptanceComponent,
          },
          {
            path: 'CULTURALTRAIN',
            component: FlexPreAcceptanceComponent,
          },
          {
            path: 'LifestyleServices',
            component: FlexPreAcceptanceComponent,
          },
          {
            path: 'OtherBenefits',
            component: OtherBenefitsComponent,
          },
          {
            path: 'policySetup',
            component: CoreFlexPolicySetupComponent
          },
          {
            path: 'benefitSummary',
            component: BenefitSummaryComponent
          },
          {
            path: 'customBundle',
            component: CustomBundleComponent
          }
        ]
      },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PolicyRoutingModule { }
