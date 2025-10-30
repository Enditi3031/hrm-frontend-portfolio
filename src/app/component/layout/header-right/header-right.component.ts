import { Component, OnInit, Renderer2, ElementRef, AfterContentInit, Input } from '@angular/core';
import { globals } from '~/common-globals';
import { ImageErrorHandlerUtils } from '~/utils/image-handle/image-err';

@Component({
    selector: 'app-header-right',
    templateUrl: './header-right.component.html',
    styleUrls: ['./header-right.component.scss']
})
export class HeaderRightComponent implements AfterContentInit {

    constructor(
        public globals: globals,
        private renderer: Renderer2,
        private elementRef: ElementRef
    ) { }

    @Input() width = 0;
    @Input() data = 0;

    user = this.globals.info;

    ngAfterContentInit() {
        console.log('nek', this.user);
        
        setTimeout(() => {
            this.renderer.setStyle(this.elementRef.nativeElement, "width", this.width + 'px');
            this.renderer.setStyle(this.elementRef.nativeElement, "display", this.width > 0 ? "block" : 'none');
            this.renderer.setStyle(this.elementRef.nativeElement, "positon", 'relative');
            this.renderer.setStyle(this.elementRef.nativeElement, "z-index", '99999');
        });
    }

    errorEventLoadAvatarError(event: ErrorEvent): void {
        ImageErrorHandlerUtils.onLoadLogoError(event);
    }


}
