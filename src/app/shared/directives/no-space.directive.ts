import { Directive, ElementRef, HostListener, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appNoSpace]'
})
export class NoSpaceDirective {

  constructor(private _el: ElementRef, private renderer: Renderer2) { }

  @HostListener('input', ['$event']) onKeyDown(event) {     
    const initalValue = this._el.nativeElement.value.trim();
    
    if (event.which === 0 && initalValue.length == 0) {     
      this._el.nativeElement.value = null; //this._el.nativeElement.value.trim();
      this.renderer.removeClass(this._el.nativeElement, 'ng-valid');
      this.renderer.removeClass(this._el.nativeElement, 'ng-untouched');

      this.renderer.addClass(this._el.nativeElement, 'ng-invalid');
      this.renderer.addClass(this._el.nativeElement, 'ng-touched');
      event.stopPropagation();
      return false;
    } 
  }

  @HostListener('input', ['$event']) onPaste(event) {
    this._el.nativeElement.value = this._el.nativeElement.value.trimLeft();
  }

  @HostListener('input', ['$event']) onInputChange(event) {     
    const initalValue = this._el.nativeElement.value.trim();
    
    if (event.which === 0 && initalValue.length == 0) {     
      this._el.nativeElement.value = null; //this._el.nativeElement.value.trim();
      this.renderer.removeClass(this._el.nativeElement, 'ng-valid');
      this.renderer.removeClass(this._el.nativeElement, 'ng-untouched');

      this.renderer.addClass(this._el.nativeElement, 'ng-invalid');
      this.renderer.addClass(this._el.nativeElement, 'ng-touched');
      event.stopPropagation();
      return false;
    } 
  }

}
