import { ItemType } from '@app/policy/models';

export const PaymentTime: ItemType[] = [
    { name: '# of weeks before start/transfer date', value: 'BEFSTART'},
    { name: 'On start/transfer date', value: 'ONSTART'},
    { name: 'With signed repayment agreement', value: 'WITHSIGN'},
    { name: 'Other', value: 'OTHER'}
];
