import { ItemType } from '@app/policy/models';

export const DurationTypeList: ItemType[] = [
    { name: 'Set # of nights', value: 'SETNIGHT'},
    { name: '1 night origin + 1 night destination + En route', value: 'ONENIGHT'},
    { name: 'Other', value: 'OTHER'},
];

export const FinalMove_DurationTypeList: ItemType[] = [
    { name: 'Set # of nights', value: 'NUMNIGHT'},
    { name: '1 night origin + 1 night destination + En route', value: 'ONENIGHT'},
    { name: 'Other - see travel policy', value: 'OTHER'},
];
