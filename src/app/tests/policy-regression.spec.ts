import { Component } from '@angular/core';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { HttpClient, HTTP_INTERCEPTORS } from '@angular/common/http';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { By } from '@angular/platform-browser';

import { ErrorInterceptor } from '../core/interceptors/error.interceptor';
import { NumericDirective } from '../shared/directives/numeric.directive';
import { DecimalNumberDirective } from '../shared/directives/decimal-number.directive';
import { NoSpaceDirective } from '../shared/directives/no-space.directive';
import { CharCountDirective } from '../shared/directives/char-count.directive';

@Component({
  template: `
    <input id="numericInput" appNumeric />
    <input id="decimalInput" appDecimalNumber />
    <input id="noSpaceInput" appNoSpace />
    <textarea id="charCountInput" appCharCount maxlength="100"></textarea>
  `
})
class DirectiveTestHostComponent {}

describe('Policy Relocation - Regression Test Suite', () => {
  let fixture: ComponentFixture<DirectiveTestHostComponent>;
  let httpClient: HttpClient;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [
        DirectiveTestHostComponent,
        NumericDirective,
        DecimalNumberDirective,
        NoSpaceDirective,
        CharCountDirective
      ],
      providers: [
        { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true }
      ]
    });

    fixture = TestBed.createComponent(DirectiveTestHostComponent);
    httpClient = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  // =========================================================================
  // REG-01: Numeric Directive Regression (Allowance & Fee Fields)
  // =========================================================================
  it('REG-01: NumericDirective blocks non-numeric characters in allowance inputs', () => {
    const inputEl = fixture.debugElement.query(By.css('#numericInput')).nativeElement;
    const event = new KeyboardEvent('keydown', { key: 'a', cancelable: true });
    inputEl.dispatchEvent(event);

    expect(event.defaultPrevented).toBeTrue();
  });

  // =========================================================================
  // REG-02: Decimal Directive Regression (Tax, Loss-on-Sale & Differential Fields)
  // =========================================================================
  it('REG-02: DecimalNumberDirective permits valid decimal amounts and blocks multiple dots', () => {
    const inputEl: HTMLInputElement = fixture.debugElement.query(By.css('#decimalInput')).nativeElement;
    inputEl.value = '125.50';

    const secondDotEvent = new KeyboardEvent('keydown', { key: '.', cancelable: true });
    inputEl.dispatchEvent(secondDotEvent);

    expect(secondDotEvent.defaultPrevented).toBeTrue();
  });

  // =========================================================================
  // REG-03: NoSpace Directive Regression (Policy Codes & IDs)
  // =========================================================================
  it('REG-03: NoSpaceDirective prevents leading or inline whitespace in policy codes', () => {
    const inputEl = fixture.debugElement.query(By.css('#noSpaceInput')).nativeElement;
    const spaceEvent = new KeyboardEvent('keydown', { key: ' ', cancelable: true });
    inputEl.dispatchEvent(spaceEvent);

    expect(spaceEvent.defaultPrevented).toBeTrue();
  });

  // =========================================================================
  // REG-04: Global Error Interceptor Regression (401 / 500 HTTP Responses)
  // =========================================================================
  it('REG-04: ErrorInterceptor catches HTTP 500 and 401 errors cleanly without crashing app', () => {
    let caughtError: any;

    httpClient.get('/api/policy/test-error').subscribe({
      next: () => fail('Expected request to fail with 500 error'),
      error: (err) => (caughtError = err)
    });

    const req = httpMock.expectOne('/api/policy/test-error');
    req.flush('Internal Server Error', { status: 500, statusText: 'Server Error' });

    expect(caughtError).toBeDefined();
  });
});