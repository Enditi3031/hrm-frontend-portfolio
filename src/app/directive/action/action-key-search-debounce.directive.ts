import { Directive, ElementRef, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { Subject, Subscription } from "rxjs";
import { debounceTime } from "rxjs/operators";

@Directive({
    selector: '[d-debounce-time-key-search-input]'
})
export class DebounceKeySearchTimeInputDirective implements OnInit {
    @Input() debounceTime = 500;
    @Output() keyup_event_debounce_time = new EventEmitter<string>();

    constructor(protected element_ref: ElementRef<HTMLElement>) { }

    protected $keyup_event = new Subject<string>();

    //===============================OBSERVABLE vARIABLES===============================

    private subs = new Subscription();

    value_input = '';

    ngOnInit(): void {
        const element = this.element_ref.nativeElement as HTMLInputElement;
        this.value_input = element.value || '';

        element.addEventListener('keyup', (event) => {
            if ((this.value_input == element.value || '') && event.key != 'Enter') return;
            this.value_input = element.value || '';
            this.$keyup_event.next(element.value || '');
        });

        element.addEventListener('paste', () => {
            this.$keyup_event.next(element.value || '');
        });

        this.subs.add(this.$keyup_event.pipe(debounceTime(this.debounceTime)).subscribe(value => {
            this.keyup_event_debounce_time.emit((value || '').trim());
        }));
    }

    ngOnDestroy(): void {
        this.subs.unsubscribe();
    }


}