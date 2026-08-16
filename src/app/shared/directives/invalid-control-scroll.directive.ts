import {
  Directive,
  HostListener,
  ElementRef
} from "@angular/core";
import { FormGroupDirective } from "@angular/forms";
import { fromEvent } from "rxjs";
import { debounceTime, take } from "rxjs/operators";

@Directive({
  selector: "[appInvalidControlScroll]"
})

export class InvalidControlScrollDirective {
  private get containerEl(): any {
    return window;
  }

  constructor(
    private el: ElementRef,
    private formGroupDir: FormGroupDirective
  ) { }

  @HostListener("ngSubmit") onSubmit() {
    this.scrollToFirstInvalidControl();
  }

  // find the first invalid control of form and scroll to that place.
  private scrollToFirstInvalidControl() {
    let firstInvalidControl: HTMLElement = this.el.nativeElement.querySelector(
      ".ng-invalid"
    );

    if (!firstInvalidControl) return;

    if (firstInvalidControl && firstInvalidControl.nodeName == 'FORM') {

      if (firstInvalidControl.parentElement.nodeName != 'APP-COREFLEX-TAB') {
        firstInvalidControl = firstInvalidControl.closest('.card')

        if (firstInvalidControl.firstElementChild.classList.contains('collapsed')) {
          //firstInvalidControl.children.click();
          firstInvalidControl.querySelector('a').click()
          firstInvalidControl.children[1].classList.add('show');
        }

        firstInvalidControl = this.el.nativeElement.querySelector(".ng-invalid")
        firstInvalidControl = firstInvalidControl[0];
      } else if (firstInvalidControl.parentElement.nodeName == 'APP-COREFLEX-TAB') {

        firstInvalidControl = this.el.nativeElement.querySelector(".ng-invalid")
        firstInvalidControl = firstInvalidControl[0];
      }
    }

    this.containerEl.scroll({
      top: this.getTopOffset(firstInvalidControl),
      left: 0,
      behavior: "smooth"
    });

    fromEvent(this.containerEl, "scroll")
      .pipe(
        debounceTime(100),
        take(1)
      )
      .subscribe(() => firstInvalidControl.focus());
  }

  // get top offset to scroll point
  private getTopOffset(controlEl: HTMLElement): number {
    const labelOffset = 50;
    const controlElTop = controlEl.getBoundingClientRect().top;

    const absoluteControlElTop = controlElTop + window.scrollY;

    return absoluteControlElTop - labelOffset;
  }
}
