export namespace CommonConstants {
    
    export enum Status {
        Success = 201,
        BadRequest = 400,
        UnAuthorized = 401,
        Forbidden = 403,
        NotFound = 404,
        InternalServerError = 500
    }

    export enum TabEnum  {
        currentEmployee = 'CURRENT EMPLOYEE',
        newHire = 'NEW HIRE',
        homeOwner = 'HOME OWNER',
        rental = 'RENTER',
        currentEmployee_homeowner = 'Current Employee - HomeOwner',
        currentEmployee_renter = 'Current Employee - Renter',
        newHire_homeowner = 'New Hire - HomeOwner',
        newHire_renter = 'New Hire - Renter'
      }

      export enum CHKBoxType {
          ChkBenefit = 'ChkBenefit',
          ChkEmpType = 'ChkEmpType',
          ChkHomeOwner = 'ChkHomeOwner'
      }

      export const Message = {
          RequiredMissing: "Please fill the required field(s).",
          DataSaved: "Data submitted successfully",
          SavedSuccess: "Data saved successfully",
          RequiredAtLeastOne: "Please select at least one policy benefit.",
          RequiredAtLeastOneBenefit: "Please select at least one benefit across the groups.",
          DataLost: "All benefit's data will be lost. Do you want to continue?",
          PolicyClone: "This policy cannot be cloned. Please select another policy.",
          ExitMsg: "Are you sure you want to discard the changes and exit the page? Please click on Cancel button to stay on the page or click on Ok button to leave the page.",
          EmptyData: "Please fill data as you cannot perform this action on empty form.",
          NotReady: "Policy Benefits data missing. Please fill all benefits.",
          DeleteMsg: "Are you sure you want to delete selected record? Please click on Cancel button if you do not want to delete or click on Ok button to delete selected record.",
          DeleteSuccessMsg: "Policy deleted successfully.",
          SwapCoreflexToPdt : "Are you sure you want to change the CoreFlex Points Based policy to Regular Policy? \n\nThis change will delete all the saved Flex policy data. Do you still want to continue?",
          SwapPdtToCoreflex : "Are you sure you want to change the Regular Policy to CoreFlex Points Based policy? \n\nThis change will delete all the saved Regular policy data. Do you still want to continue?",
          SavePolicy:"The Policy Has Been Saved Successfully"
      }

      export const ActionType = {
          Save: "Save",
          Next: "Next",
          Submit: "Submit"
      }

      export const StorageKey = {
          IsNewPolicy: "IsNewPolicy",
          DeleteAllBenefits: "DeleteAllBenefits",
          IsCoreFlex: "isCoreflex"
      }

      export const ReimbursedByOtherLabel = "Reimbursed By (Other)";

      export const FormLabel = {
        GrossUp: 'Gross-up'
      }    

      export const CoreFlexBenefitType = [
        { name: "core", value: 'Core Benefits' }, 
        { name: "flex", value: 'Flex Benefits' }
    ] 

    export const BenefitIndicator = {
        ASSIGNHOUSING:'assignmentHousingBenefitInd',
        AIRPORTPICKUP: 'airPortPickupInd',
        APPLIANCEALLOW: 'applianceAllowInd',
        AREATOUR: 'areaTourInd',
        AUTOLOSSSALE: 'autoLossSaleInd',
        AUTOREGISTERCOST: 'autoRegisterCostInd',
        AUTORENTAL: 'autoRentalInd',
        AUTOSHIP: 'autoShipInd',
        CONCIERGESERVICE: 'conciergeSrvInd',
        DUPLICATEHOUSING:'duplicateHousingBenefitInd',
        DEPARTURESRV: 'departureSrvInd',
        DISCARDDONATE: 'discardDonateInd',
        EQUITYADVANCE: 'equityAdvanceInd',
        EQUITYLOAN: 'equityLoanInd',
        FAMILYTRANSASSIST: 'familyTransAssistInd',
        FURNITURERENTAL: 'furnitureRentalInd',
        HOMESALEBONUS: 'homeSaleBonusInd',
        HOMEPURCHASE:'homePurchaseBenefitInd',
        HOUSEHUNTING:'houseHuntingBenefitInd',
        HSBVO: 'hsBvoInd',
        HSDIRECTREIM: 'hsRirectReimInd',
        HSGBO: 'hsGboInd',
        HSMARKETING: 'hsMarketingInd',
        LEASEBREAK: 'leaseBreakInd',
        LOSSONSALE: 'lossOnSaleInd',
        LUMPSUM: 'lumpsumInd',
        MISCRELOALLOW: 'miscReloAllowInd',
        MORTGAGEDIFF: 'mortgageDiffInd',
        MORTGAGESUB: 'mortgageSubInd',
        OTHONETIMEPAY: 'othOneTimePayInd',
        PERMANENTSTORG: 'permanentStorInd',
        PROPMGMT:'propertyManagementBenefitInd',
        PETSHIP: 'petShipInd',
        REIMMEMBERDUES: 'reimMemberDuesInd',
        REPATFINALMOVE: 'repatFinalMoveInd',
        REPATHOUSEGOOD: 'repatHouseGoodInd',
        REPATMISCALLOW: 'repatMiscAllowInd',
        REPATTEMPLIVING: 'repatTempLivingInd',
        SCHOOLSEARCH: 'schoolSearchInd',
        SELFMOVE: 'selfMoveInd',
        SETTLINGIN: 'settlingInInd',
        SURFSEAAIR: 'surfSeaAirInd',
        TUTIONEDUCATION: 'tutionEducationInd',
        TEMPLIVING:'temporaryLivingBenefitInd',
        USRENTASSIST:'usRentalAssistanceBenefitInd',
        FINALMOVE:'finalMoveBenefitInd',
        HOMELEAVE:'homeLeaveBenefitInd',
        IMMIGRATION:'immigrationBenefitInd',
        CULTURALTRAIN:'culturalTrainingBenefitInd',
        LANGTRAIN:'languageTrainingBenefitInd',
        PREACCEPTANCE:'preAcceptanceBenefitInd',
        SETTLINGOTHER:'settlingOtherInd',
        LIFESTYLEOTHER:'lifestyleOtherInd',
        HOUSINGOTHER:'housingOtherInd',
        MOVINGOTHER:'movingOtherInd',
        COMPENSATION:'destinationServiceBenefitInd',
        HOMESALE:'homeSaleBenefitInd',
        HHG:'oneTimePaymentBenefitInd',
        ONGOINGPMT:'compensationBenefitInd',
        ONETIMEPMT:'houseHoldGoodsBenefitInd',
        DESTSERVICE:'onGoingBenefitInd',
      } 
}
