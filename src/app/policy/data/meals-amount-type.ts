import { ItemType } from '@app/policy/models';

export const MealsAmount: ItemType[] = [
    {value: 'FLAT', name: 'Flat Amount'},
    {value: 'GSA', name: 'GSA Rate'},
    {value: 'DOS', name: 'DOS Rate'},       
    {value: 'OTHER', name: 'Other - see travel policy'},
];