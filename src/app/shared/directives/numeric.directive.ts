import { Directive, ElementRef, HostListener, Input } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[appNumeric]'
})
export class NumericDirective {

  @Input() maxlength: string;
  maxNumlength: number;

  constructor(private _el: ElementRef) { }

  @HostListener('input', ['$event']) onInputChange(event) {
    
    this.maxNumlength = parseInt(this.maxlength) || 10;    
    
    const initalValue = this._el.nativeElement.value;   

    if (initalValue.length > this.maxNumlength) {
      var oldstr = this._el.nativeElement.value.substring(0, this._el.nativeElement.value.length - 1);
      this._el.nativeElement.value = oldstr;
      event.stopPropagation();
      return false;
    }

    //if (initalValue.length == 1 && initalValue == '0') {
    //  this._el.nativeElement.value = "";
    //  event.stopPropagation();
    //  return false;
    //}

    this._el.nativeElement.value = initalValue.replace(/[^0-9]*/g, '');
    if (initalValue !== this._el.nativeElement.value) {
      event.stopPropagation();
    }
  }
}

