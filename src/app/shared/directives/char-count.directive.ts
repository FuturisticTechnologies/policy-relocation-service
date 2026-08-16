import { Directive, ElementRef, HostListener, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appCharCount]'
})
export class CharCountDirective implements OnInit {

  @Input() maxlength: string;
  maxNumlength: number;

  constructor(private _el: ElementRef) { }

  ngOnInit(): void {
    this.maxNumlength = parseInt(this.maxlength) || 50;
    this._el.nativeElement.parentElement.insertAdjacentHTML('beforeend', '<span style="float: right;" class="benefitText">' +
      '0/' + this.maxNumlength + ' chars</span>');
  }

  @HostListener(':input', ['$event']) onInputChange(event) {
    let initalValue = this._el.nativeElement.value.length;
    if (this._el.nativeElement.parentElement.childNodes.length > 2)
      this._el.nativeElement.parentElement.removeChild(this._el.nativeElement.parentElement.childNodes[2]);
    this._el.nativeElement.parentElement.insertAdjacentHTML('beforeend', '<span style="float: right;" class="benefitText">' +
      initalValue + '/' + this.maxNumlength + ' chars</span>');

  }

}
