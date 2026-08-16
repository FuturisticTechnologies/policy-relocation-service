import { ItemType } from '@app/policy/models';

export const CalculationMethodList: ItemType[] = [
    { name: 'Annually', value: 'ANNUALLY'},
    { name: 'Semi-Annually', value: 'SEMIANUL'},
    { name: 'Quarterly', value: 'QUARTRLY'},
    { name: 'Monthly', value: 'MONTHLY'},
    { name: 'Other', value: 'OTHER'}
];
