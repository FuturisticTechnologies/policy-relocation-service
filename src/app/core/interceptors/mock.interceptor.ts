import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpResponse
} from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

/*
 * TEMP — LOCAL UI REVIEW ONLY. NOT FOR ANY REAL DEPLOYMENT.
 *
 * This intercepts every outgoing HTTP call to the real backend
 * (corpdevvl204.corp.aires.com etc.) and instantly returns a safe,
 * generic fake response instead of letting it hit the network and hang.
 *
 * To remove: delete this file and remove its registration in app.module.ts.
 */
@Injectable()
export class MockInterceptor implements HttpInterceptor {

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    // Only intercept calls going to the real backend hosts — leave everything
    // else (local assets, fonts, etc.) alone.
    const isBackendCall =
      request.url.includes('corp.aires.com') ||
      request.url.includes('10.101.164.13');

    if (!isBackendCall) {
      return next.handle(request);
    }

    const mockBody = this.buildMockResponse(request);

    // Small artificial delay so loading spinners still visibly show/hide
    // instead of flashing instantly — feels more like a real screen.
    return of(new HttpResponse({ status: 200, body: mockBody })).pipe(delay(300));
  }

  private buildMockResponse(request: HttpRequest<any>): any {
    const url = request.url.toLowerCase();

    // Add specific shapes here as you hit screens that need something
    // more realistic than an empty list/object.

    if (url.includes('/policies/benefits')) {
      return { data: { policyBenefitsConfigEmployeeResponseList: [] } };
    }

    if (url.includes('/login') || url.includes('/auth')) {
      return {
        data: {
          empId: 1,
          userName: 'demo.user',
          isLoggedIn: true,
          token: 'mock-token'
        }
      };
    }

    // Generic safe fallback for any other endpoint — empty data envelope.
    // Works for both list-style and object-style consumers in most cases.
    return { data: [] };
  }
}
