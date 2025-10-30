import { Directive, ElementRef, EventEmitter, HostListener, Input, OnInit, Output } from "@angular/core";
import { BehaviorSubject, Subscription } from "rxjs";
import { debounceTime } from "rxjs/operators";

'<ul d-infinity-scroll [delayTime]="543"> </ul>'

@Directive({
    selector: '[d-infinity-scroll]',
})
export class InfinityScrollDirective implements OnInit {
    @Input() delayTime: number = 0;
    @Input() scrollThrottleDistance: number = 2;
    @Input() scrollWindow: boolean = false;
    @Input() paddingBottom:number = 0;

    @Output() scrollTop = new EventEmitter<number>();
    @Output() scrollBottom = new EventEmitter<number>();
    @Output() scrollLeft = new EventEmitter<number>();
    @Output() scrollRight = new EventEmitter<number>();
    @Output() scrolling = new EventEmitter<number>();

    scroll$ = new BehaviorSubject<number>(0);

    private subs = new Subscription();

    constructor(private element: ElementRef<HTMLUListElement>) {}

    ngOnInit(): void {
        this.detectScrolling();
    }

    ngOnDestroy(): void {
        this.subs.unsubscribe();
    }

    private detectScrolling(): void {

        const NUMBER_PX_DISTANCE = (100 * this.scrollThrottleDistance);
        this.subs.add(this.scroll$.pipe(debounceTime(this.delayTime)).subscribe(heightScroll => {
            if(heightScroll > this.element.nativeElement.scrollHeight - NUMBER_PX_DISTANCE) {
                this.scrollTop.emit(heightScroll);
            }

            if(heightScroll-this.paddingBottom < NUMBER_PX_DISTANCE) {
                this.scrollBottom.emit(heightScroll);
            }
        }));
    }

    @HostListener('scroll', ['$event'])
    onScroll(): void {
        const heightScrolled = this.element.nativeElement.clientHeight + (this.element.nativeElement.scrollTop * -1);
        this.scrolling.emit(heightScrolled);
        this.scroll$.next(heightScrolled);
    }
}
