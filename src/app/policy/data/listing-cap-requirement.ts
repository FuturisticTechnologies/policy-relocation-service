import { ItemType } from '@app/policy/models';

export const ListingCapRequirementList: ItemType[] = [
    { name: 'Within 103% of average Most Likely Sales Price as established in Borkers Market Analysis', value: '103AVRGE'},
    { name: 'Within 105% of average Most Likely Sales Price as established in Borkers Market Analysis', value: '105AVRGE'},
    { name: 'Within 103% of average Appraised value', value: '103INSPMORT'},
    { name: 'Within 105% of average Appraised value', value: '105INSPMORT'},
    { name: 'Other', value: 'OTHER'}
];
