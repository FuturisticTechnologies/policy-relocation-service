import { ItemType } from '@app/policy/models';

export const TransportationType2List: ItemType[] = [
    { name: 'Rental Car', value: 'RENTAL'},
    { name: 'Public Transport', value: 'PUBLIC'},
    { name: 'Ride-Share', value: 'SHARE'},
    { name: 'Other (Indicate type in Comments)', value: 'OTHER'}
];