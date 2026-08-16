import { ItemType } from '@app/policy/models';

export const HomeOwnerTypeList: ItemType[] = [
    { name: 'Homeowner', value: 'HOMEOWNR'},
    { name: 'Renter', value: 'RENTER'},
    { name: 'Both - all benefits are equal', value: 'BOTHEQUL'},
    { name: 'Both - benefits differ by type', value: 'BOTHDIFF'}
];
