import { ItemType } from '@app/policy/models';

export const AssignmentTypeList: ItemType[] = [
    {value: 'SHTM', name: 'Short-Term EE Only'},
    {value: 'LGTM', name: 'Long-Term'},
    {value: 'STFM', name: 'Short Term w/ Family'},
    {value: 'PERM', name: 'Permanentááá'},
    {value: 'CMTR', name: 'Commuter'},
    {value: 'INTR', name: 'Intern'},
    {value: 'NREL', name: 'Non-Relocation'},
    {value: 'RLTM', name: 'Rotational - Long Term'},
    {value: 'RSTM', name: 'Rotational - Short Term '}    
];