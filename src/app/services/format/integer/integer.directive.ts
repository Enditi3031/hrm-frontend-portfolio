import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
    selector: '[ServiceFormatIntegerDirective]'
})
export class IntegerDirective {

    // public element: ElementRef;

    @Input() isEN = 'en';

    constructor(public el: ElementRef) {

    }

    @HostListener("keyup") keupValue() {
        const regx = this.isEN ? /[^0-9\,]+/g : /[^0-9\.]+/g;
        this.el.nativeElement.value = this.el.nativeElement.value.replace(regx, '');
        this.changes();
    }

    changes = () => {
        const regx = this.isEN ? /\,/g : /\./g;
        const value = this.el.nativeElement.value.toString().replace(regx, '');
        const val = isNaN(value) ? 0 : +value;
        const res = isNaN(value) ? 0 : ((val < 0) ? 0 : value);

        const type = this.isEN ? 'en' : 'vi';
        this.el.nativeElement.value = Number(res).toLocaleString(type);
    }
}