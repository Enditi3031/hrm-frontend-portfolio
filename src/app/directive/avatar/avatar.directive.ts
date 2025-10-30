import { Directive, ElementRef, Renderer2, Input, OnChanges, SimpleChanges } from '@angular/core';

@Directive({
    selector: '[avatar]'
})
export class AvatarDirective implements OnChanges {
    @Input() width: number;
    @Input() height: number;
    @Input() type = true;
    @Input() src: string;
    @Input() title: string;
    @Input() background: string;
    @Input() color: string;
    @Input() addclass: string;
    @Input() reverse = false;
    @Input() change = false;
    private icon = 'Chips';
    private option = { width: 30, height: 30 };
    private token = "avatar-accounts";
    constructor(
        private elementRef: ElementRef,
        private renderer: Renderer2
    ) {
    }
    ngOnChanges(e: SimpleChanges) {
        this.extract();
        this.checkstyle();
        this.elementRef.nativeElement.innerHTML = this.templates();
        this.renderer.setStyle(this.elementRef.nativeElement, 'display', 'inline-block');

    }
    extract = () => {
        if (this.title && !this.src) {
            const s = this.title.split(" ");
            if (s.length > 1) {
                if (!this.reverse) {
                    this.icon = s[0].substr(0, 1).toLocaleUpperCase() + s[1].substr(0, 1).toLocaleUpperCase();
                } else {
                    this.icon = s[s.length - 2].substr(0, 1).toLocaleUpperCase() + s[s.length - 1].substr(0, 1).toLocaleUpperCase();
                }
            } else if (s.length == 1) {
                this.icon = s[0].substr(0, 2).toLocaleUpperCase()
            } else {
                this.icon = ''
            }
        }
        if (!this.width && !this.height) {
            this.width = this.option.width;
            this.height = this.option.height;
        } else {
            if (this.width && !this.height) { this.height = this.width; }
            if (this.height && !this.width) { this.width = this.height; }
        }

    }
    templates = () => {
        let style = `width : ` + this.width + `px; height : ` + this.height + `px; line-height: ` + (this.height - 3) + `px; font-size: ` + Math.floor(this.width / 2) + `px;`;
        if (this.background) {
            style += `background : ` + this.background + ";";
        }
        if (this.color) {
            style += `color : ` + this.color;
        }
        const _class = (this.type ? "circle" : "square") + (this.addclass ? " " + this.addclass : "");
        const path = this.src;
        const str = (this.src) ? "<figure><img style='margin-bottom: 10px;' src='" + path + "'/></figure>" : "<div><span>" + this.icon + "</span></div>";
        return `<div class='accounts-avatar ` + _class + `' style='` + style + `'>` + str + `</div>`;
    }
    checkstyle = () => {
        let el = document.querySelector("style[" + this.token + "]");
        if (!el) {
            const style = `
                .circle{
                    border-radius: 50%;   
                }
                .accounts-avatar figure{
                    width : 100%;
                    height: 100%;
                    padding: 0;
                    margin: 0;
                }
                .accounts-avatar figure img{
                    width : 100%;
                }
                .accounts-avatar{
                    text-align: center;
                    background: #373e4c; ;                    
                    overflow: hidden;
                    position: relative;
                    cursor: pointer;
                    border : 2px solid #f7941e;
                    -webkit-transition : border 500ms ease-out;
                    -moz-transition : border 500ms ease-out;
                    -o-transition : border 500ms ease-out;
                    transition : border 500ms ease-out;
                }
                .accounts-avatar-action{
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 100%;
                    text-align: center;
                    opacity: 0;
                    -webkit-transition: opacity 0.3s ease-in-out;
                    -moz-transition: opacity 0.3s ease-in-out;
                    -ms-transition: opacity 0.3s ease-in-out;
                    -o-transition: opacity 0.3s ease-in-out;
                    transition: opacity 0.3s ease-in-out;

                    -webkit-transition: background-color 0.3s ease;
                    -moz-transition: background-color 0.3s ease;
                    -ms-transition: background-color 0.3s ease;
                    -o-transition: background-color 0.3s ease;
                    transition: background-color 0.3s ease;

                }
                .accounts-avatar:hover{
                    border : 1px solid #1a73e8;
                }
                .accounts-avatar:hover .accounts-avatar-action{
                    zoom: 1;
                    filter: alpha(opacity=50);
                    opacity: 0.5;
                    background-color : rgba(32,33,36,0.6)
                }
            `;
            el = this.renderer.createElement('style');
            this.renderer.setAttribute(el, 'type', 'text/css');
            this.renderer.setAttribute(el, this.token, '');
            this.renderer.appendChild(document.head, el);
            const text = this.renderer.createText(style);
            this.renderer.appendChild(el, text);
        }
    }
}
