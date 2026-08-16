import { ItemType } from '@app/policy/models';

export const ReloAllowanceCalculationMethod: ItemType[] = [
    { name: '1 week salary', value: 'ONEWEEK'},
    { name: '2 week salary', value: 'TWOWEEK'},
    { name: '1 month salary', value: 'ONEMONTH'},
    { name: 'Other', value: 'OTHER'}
];
