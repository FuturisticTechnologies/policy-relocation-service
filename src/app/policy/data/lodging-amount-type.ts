import { ItemType } from '@app/policy/models';

export const LodgingAmount: ItemType[] = [
    {value: 'FLAT', name: 'Flat Amount/Night'},
    {value: 'GSA', name: 'GSA Rate'},
    {value: 'DOS', name: 'DOS Rate'},       
    {value: 'OTHER', name: 'Other - see travel policy'},
];

export const FinalMove_LodgingAmount: ItemType[] = [
    {value: 'FLAT', name: 'Flat Amount'},
    {value: 'GSA', name: 'GSA Rate'},
    {value: 'DOS', name: 'DOS Rate'},       
    {value: 'OTHER', name: 'Other - see travel policy'},
];

export const PreLodgingAmount: ItemType[] = [
    {value: 'FLATAMNT', name: 'Flat Amount/Night'},
    {value: 'GSA', name: 'GSA Rate'},
    {value: 'DOS', name: 'DOS Rate'},       
    {value: 'OTHER', name: 'Other - see travel policy'},
];

export const TemporaryLiving_LodgingAmount: ItemType[] = [
    {value: 'FLATAMT', name: 'Flat Amount'},
    {value: 'GSARATE', name: 'GSA Rate'},
    {value: 'DOSRATE', name: 'DOS Rate'},       
    {value: 'OTHER', name: 'Other - see travel policy'},
];

export const HouseHuntingLodgingAmount: ItemType[] = [
    {value: 'FLATAMNT', name: 'Flat Amount/Night'},
    {value: 'GSA', name: 'GSA Rate'},
    {value: 'DOS', name: 'DOS Rate'},       
    {value: 'OTHER', name: 'Other - see travel policy'},
];