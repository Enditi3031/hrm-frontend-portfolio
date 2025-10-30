import { EventEmitter, Input, OnDestroy } from '@angular/core';
import { Output, HostListener } from '@angular/core';
import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[d-click-outside-close-popup]'
})
export class ClickOutsideClosePopupDirective implements OnDestroy {
  constructor(private element_ref: ElementRef) { }
  @Input() isShowPopupWindow = false;
  @Input() isUseOnlyOne = false;
  isClose = false;



  @Output() outsideClick: EventEmitter<MouseEvent> = new EventEmitter();

  ngOnDestroy(): void {
    window.removeEventListener('mousedown', this.onClickOutsideClosePopup)
  }

  @HostListener('document:mousedown', ['$event'])
  onClickOutsideClosePopup(event: MouseEvent): void {
    let showAutocomplete =false;

    const target = event.target as HTMLElement;
    if (target.closest('mat-option')) showAutocomplete = true;

    if (!this.element_ref.nativeElement.contains(event.target) && !this.isShowPopupWindow) {
      if(showAutocomplete) return;
      if (this.isClose && this.isUseOnlyOne) return;
      this.outsideClick.emit(event);
      this.isClose = true;
    }
  }


}
