import { ItemType } from '@app/policy/models';

export const FinalMealDurationTypeList: ItemType[] = [
    { name: 'Set # of days', value: 'SETDAYS'},
    { name: '1 day origin + 1 day destination + En route', value: 'ONEDAY'},
    { name: 'Other', value: 'OTHER'},
];
