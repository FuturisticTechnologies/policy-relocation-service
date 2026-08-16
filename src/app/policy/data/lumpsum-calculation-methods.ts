import { ItemType } from '@app/policy/models';

export const LumpsumCalculationMethodsList: ItemType[] = [
    { name: 'Outside Data Provider', value: 'OTDDTPRD'},
    { name: 'Aires Lump Sum Tool', value: 'AIRELMPS'},
    { name: 'Family Size/Distance Matrix', value: 'FAMLMTRX'},
    { name: 'Flat Amount', value: 'FLATAMNT'},
    { name: 'Other', value: 'OTHER'}
];
