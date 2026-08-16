import { ItemType } from '@app/policy/models';

export const AccompayingFamilyMemberList: ItemType[] = [
    {value: 'EEONLY', name: 'Transferee Only'},
    {value: 'EESPOUSE', name: 'Transferee + Spouse/Partner Only'},
    {value: 'EEFAMILY', name: 'Transferee + Family'},       
];