import { ItemType } from '@app/policy/models';

export const HomeSaleComplianceList: ItemType[] = [
    { name: 'Contract Upon bona fide outside offer', value: 'BONAFIDE'},
    { name: 'Contract upon inspection contingency removal', value: 'INSPECTI'},
    { name: 'Contract upon inspection + Mortgage contingency removal', value: 'INSPMORT'},
    { name: 'Contract upon inspection + Mortgage contingency removal + addl. Requirements', value: 'INCONADD'}
];
