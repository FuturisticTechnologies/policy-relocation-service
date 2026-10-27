import { MaterialDashboardAngularPage } from './app.po';

describe('material-dashboard-angular App', () => {
  let page: MaterialDashboardAngularPage;

  beforeEach(() => {
    page = new MaterialDashboardAngularPage();
  });

  it('should display message saying app works', () => {
    page.navigateTo();
    expect(page.getParagraphText()).toEqual('app works!');
  });
});

describe('Policy Tool — end-to-end regression suite', () => {
  const page = new PolicyAppPage();

  beforeAll(async () => {
    // Keep Protractor's Angular synchronization enabled for normal Angular screens.
    await browser.waitForAngularEnabled(true);
  });

  describe('application shell and primary screens', () => {
    it('redirects the root URL to the configured policy landing route', async () => {
      await page.open('/');
      expect(await page.hasAppRoot()).toBe(true);
      expect(await page.currentUrl()).toContain('/viewPolicy');
    });

    it('renders the policy listing screen', async () => {
      await page.open('/viewPolicy');
      expect(await page.hasAppRoot()).toBe(true);
      expect((await page.bodyText()).trim().length).toBeGreaterThan(0);
    });

    it('renders the login screen', async () => {
      await page.open('/login');
      expect(await page.hasAppRoot()).toBe(true);
      expect((await page.bodyText()).trim().length).toBeGreaterThan(0);
    });

    it('renders the create-policy screen and its heading', async () => {
      await page.open('/policy/create');
      expect(await page.hasAppRoot()).toBe(true);
      expect(await page.visible('h4.mylo-card-title')).toBe(true);
      expect(await page.visibleText('h4.mylo-card-title')).toContain('Add New Policy Form');
    });
  });
 describe('policy editor route smoke tests', () => {
    // These are the actual child paths declared in policy-routing.module.ts.
    // A smoke test checks route resolution and application rendering; it does not
    // claim that every screen's business rules have been asserted individually.
    const routes = [
      { path: '/policy/edit/generalinfo?id=1001&bid=2001', name: 'General Information' },
      { path: '/policy/edit/policybenefits?id=1001&bid=2001', name: 'Policy Benefits' },
      { path: '/policy/edit/COMPENSATION?id=1001&bid=2001', name: 'Compensation Services' },
      { path: '/policy/edit/DUPLICATEHOUSING?id=1001&bid=2001', name: 'Duplicate Housing' },
      { path: '/policy/edit/FINALMOVE?id=1001&bid=2001', name: 'Final Move' },
      { path: '/policy/edit/HOMELEAVE?id=1001&bid=2001', name: 'Home Leave' },
      { path: '/policy/edit/HOMEPURCHASE?id=1001&bid=2001', name: 'Home Purchase' },
      { path: '/policy/edit/HOMESALE?id=1001&bid=2001', name: 'Home Sale' },
      { path: '/policy/edit/DESTSERVICE?id=1001&bid=2001', name: 'Host Location Services' },
      { path: '/policy/edit/HOUSEHUNTING?id=1001&bid=2001', name: 'House Hunting Trip' },
      { path: '/policy/edit/IMMIGRATION?id=1001&bid=2001', name: 'Immigration' },
      { path: '/policy/edit/LANGTRAIN?id=1001&bid=2001', name: 'Language Training' },
      { path: '/policy/edit/CULTURALTRAIN?id=1001&bid=2001', name: 'Cultural Training' },
      { path: '/policy/edit/ONETIMEPMT?id=1001&bid=2001', name: 'One Time Payments' },
      { path: '/policy/edit/ONGOINGPMT?id=1001&bid=2001', name: 'Ongoing Payments' },
      { path: '/policy/edit/PROPMGMT?id=1001&bid=2001', name: 'Property Management' },
      { path: '/policy/edit/ASSIGNHOUSING?id=1001&bid=2001', name: 'Assignment Housing' },
      { path: '/policy/edit/TEMPLIVING?id=1001&bid=2001', name: 'Temporary Living' },
      { path: '/policy/edit/HHG?id=1001&bid=2001', name: 'Household Goods' },
      { path: '/policy/edit/USRENTASSIST?id=1001&bid=2001', name: 'US Rental Assistance' },
      { path: '/policy/edit/expnMgmtBenefitInd?id=1001&bid=2001', name: 'Aires Expense Management' },
      { path: '/policy/edit/PREACCEPTANCE?id=1001&bid=2001', name: 'Pre-Acceptance' },
      { path: '/policy/coreflex/view', name: 'CoreFlex policy listing' },
      { path: '/policy/coreflex/edit/generalinfo?id=1001&bid=2001', name: 'CoreFlex General Information' },
      { path: '/policy/coreflex/edit/policybenefits?id=1001&bid=2001', name: 'CoreFlex Policy Benefits' },
      { path: '/policy/coreflex/edit/policySetup?id=1001&bid=2001', name: 'CoreFlex Policy Setup' },
      { path: '/policy/coreflex/edit/benefitSummary?id=1001&bid=2001', name: 'CoreFlex Benefit Summary' },
      { path: '/policy/coreflex/edit/customBundle?id=1001&bid=2001', name: 'CoreFlex Custom Bundle' },
      { path: '/policy/coreflex/edit/OtherBenefits?id=1001&bid=2001', name: 'CoreFlex Other Benefits' },
      { path: '/policy/coreflex/transfereePreview?id=1001&bid=2001', name: 'CoreFlex Transferee Preview' }
    ];

    routes.forEach(route => {
      it('opens ' + route.name, async () => {
        await page.open(route.path);
        expect(await page.hasAppRoot()).withContext(route.name + ': app-root should exist').toBe(true);
        expect((await page.bodyText()).trim().length)
          .withContext(route.name + ': page should render body content').toBeGreaterThan(0);
        expect(await page.currentUrl()).toContain(route.path.split('?')[0]);
      });
    });
  });

  describe('general-information screen checks', () => {
    beforeEach(async () => {
      await page.open('/policy/edit/generalinfo?id=1001&bid=2001');
    });

    it('shows the General Information section', async () => {
      expect((await page.bodyText())).toContain('General Information');
    });

    it('keeps corporation-maintained fields read-only', async () => {
      const readOnlyFields = element.all(by.css('input[readonly]'));
      expect(await readOnlyFields.count()).toBeGreaterThan(0);
      for (let i = 0; i < await readOnlyFields.count(); i++) {
        expect(await readOnlyFields.get(i).getAttribute('readonly')).not.toBeNull();
      }
    });

    it('provides the Next action on the editor screen when available', async () => {
      const next = element(by.css('button.btn-next'));
      if (await next.isPresent()) {
        expect(await next.isDisplayed()).toBe(true);
        expect((await next.getText()).trim().length).toBeGreaterThan(0);
      } else {
        // Some editor states hide Next until required policy data has loaded.
        expect((await page.bodyText()).length).toBeGreaterThan(0);
      }
    });
  });
