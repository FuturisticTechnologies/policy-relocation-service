import { ComponentFixture } from '@angular/core/testing';
/* tslint:disable:no-unused-variable */

import { TestBed, async } from '@angular/core/testing';
import { NumericDirective } from './numeric.directive';
import { Component, Directive, ElementRef, HostListener, Input, DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

@Component({
  template:`<input 
    type="number"
    maxlength="10"
    appNumeric
    class="form-control"
    />`
})
class TestComponent { }

describe('NumericDirective', () => {
  let _el: ElementRef;

  let component: TestComponent;
  let fixture: ComponentFixture<TestComponent>;
  let inputEl: DebugElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ TestComponent, NumericDirective ]
    });
    
    fixture = TestBed.createComponent(TestComponent);
    component = fixture.componentInstance;
    inputEl = fixture.debugElement.query(By.directive(NumericDirective));
  
    fixture.detectChanges(); // initial binding 

    expect(inputEl.nativeElement).toBeDefined();
  });

  it('should create an instance', () => {
    const directive = new NumericDirective(_el);
    expect(directive).toBeTruthy();
  });

  // it('should check maxlength', () => {
  //   fixture.detectChanges();
  //   inputEl.nativeElement.value = 12345678912;

  //   inputEl.triggerEventHandler('onchange', { target: inputEl.nativeElement});
  //   fixture.detectChanges();

  //   expect(inputEl.nativeElement.value).toEqual('1234567891');
  // });
});
