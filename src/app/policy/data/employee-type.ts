import { ItemType } from '@app/policy/models';

export const EmployeeTypeList: ItemType[] = [
    { name: 'Current Employee', value: 'CURREMP'},
    { name: 'New Hire', value: 'NEWHIRE'},
    { name: 'Both - all benefits are equal', value: 'BOTHEQUL'},
    { name: 'Both - benefits differ by type', value: 'BOTHDIFF'}
];
