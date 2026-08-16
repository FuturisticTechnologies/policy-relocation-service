import { ItemType } from '@app/policy/models';

export const FrequencyTypeList: ItemType[] = [
    { name: 'One Time', value: 'ONETIME'},
    { name: 'Daily', value: 'DAILY'},
    { name: 'Weekly', value: 'WEEKLY'},
    { name: 'Monthly', value: 'MONTHLY'},
    { name: 'Quarterly', value: 'QUARTRLY'},
    { name: 'Semi-Annually', value: 'SEMIANUL'},
    { name: 'Annually', value: 'ANNUALLY'},
    { name: 'Other', value: 'OTHER'},
];
