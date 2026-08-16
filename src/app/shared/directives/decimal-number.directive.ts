import { Directive, ElementRef, HostListener, Input  } from '@angular/core';

@Directive({
  selector: '[appDecimalNumber]'
})
export class DecimalNumberDirective {

  constructor(private _el: ElementRef) { }

  @Input() maxNumLength: string;
  @Input() decimalNumLength: string;
  @Input() negative: boolean = false;
  @Input() allowNegative: boolean = false;

  maxlength: number;
  decimalLength: number;
  tempMaxLength: number;

  @HostListener('input', ['$event']) onKeyDown(event) {    
    
    this.maxlength = parseInt(this.maxNumLength) || 8;
    this.decimalLength = parseInt(this.decimalNumLength) || 2;
    
    const allowChar = ['.', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    let initalValue: string = this._el.nativeElement.value;

    var inputchar = event.data;

    if (allowChar.indexOf(inputchar) == -1) {
        if(initalValue.indexOf(inputchar) == initalValue.length) {
          this._el.nativeElement.value = initalValue.substring(0, initalValue.length - 1);
        } else {
          this._el.nativeElement.value = initalValue.substring(0, initalValue.indexOf(inputchar))+initalValue.substring(initalValue.indexOf(inputchar)+1, initalValue.length);
        }
        
        event.stopPropagation();
        event.preventDefault();
        return false;
    }

    if(initalValue.includes('.')) {
        this.tempMaxLength = this.maxlength + this.decimalLength + 1;
    } else {
        this.tempMaxLength = this.maxlength;
    }

    if (initalValue.length > this.tempMaxLength) {
      var oldstr = initalValue.substring(0, initalValue.length - 1);

      if(initalValue.includes('.')) {
        const spliddedNumber: string[] = initalValue.split('.');
        if(spliddedNumber[0].length > this.maxlength) {
            oldstr = spliddedNumber[0].substring(0, this.maxlength);
            oldstr = oldstr + '.' + spliddedNumber[1];
        }
      } 
      
      this._el.nativeElement.value = oldstr;
      event.stopPropagation();
      return false;
    }

    if (initalValue.lastIndexOf('-') > 0) {
      this._el.nativeElement.value = initalValue.substring(0, initalValue.length - 1);
      event.preventDefault();
      return false;
    }

    const arr = initalValue.split('.');
    if (inputchar == '.' && arr.length > 2) {
      this._el.nativeElement.value = initalValue.substring(0, initalValue.length - 1);
    }

    //Two Decimal places
    if (arr && arr.length == 2 && arr[1].length > 2) {
      this._el.nativeElement.value = initalValue.substring(0, initalValue.length - 1);
      return false;
    }

    //This will append negative (-) before the number.
    if (this.negative) {
      if (initalValue.indexOf('-') == -1) {
        this._el.nativeElement.value = "-" + initalValue;
      }
    }
  }


}
