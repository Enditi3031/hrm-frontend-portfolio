import { Directive, Input, ElementRef, Renderer2, HostListener } from '@angular/core';

@Directive({
    selector: '[ngPrint]'
})
export class PrintDirective {
    @Input("ngPrint") template: string;
    style =`
    .screen-print-display-block,
    [print-content] {
        display: none;
    }
    .screen-monitor-postion-sticky {
        position: sticky;
    }
    @media print {
        table {
            border-collapse: collapse;
            border-spacing: 0;
            
        }
        table, td , th{
            border : 1px solid #eee;
        }
        .screen-monitor-postion-sticky{
            position: initial;
        }
        [rootlayout] {
            display: none;
        }
        [print-content] {
            display: block;
        }
        [print-content] img {
            max-width: 100%;
        }
        .screen-print-display-block {
            display: block;
        }
        table[print-border] td,
        table.print-border td,
        table[print-border] th,
        table.print-border th{
            border: 1px solid #000!important;
            margin-top: -1px!important;
            margin-left: -1px!important;
            color : #000!important;
        }
        table thead[secondary] th,
        table thead.secondary th,
        table.secondary th{
            background: #6c757d!important;
            color : white!important
        }
        .screen-print-display-none {
            display: none;
        }
        body {
            background: white!important;
            -webkit-print-color-adjust:exact;
        }
        #content, #page {
            width: 100%; 
            margin: 0; 
            float: none;
            }
            @page { margin: 20px }
            body {
            background: #fff !important;
            color: #000;
            }
            
            h1 {
            font-size: 24pt;
            }
            
            h2, h3, h4 {
            font-size: 14pt;
            margin-top: 25px;
            }
            ul{
                padding-left : 10px;
            }
            ul li{
                list-style-type: none;
            }
            .bg-secondary {
                background-color: #6c757d!important;
            }
    }
    `
    constructor(
        private elementRef: ElementRef,
        private renderer: Renderer2
    ) {

    }
    @HostListener("click") onclick() {
        const template = document.querySelector(this.template || '[template-print]');
        let content = document.querySelector('[print-content]');
        let el = document.querySelector("style[style-cws-print]");
        if (!content) {
            content = this.renderer.createElement('div');
            this.renderer.setAttribute(content, 'print-content', '');
            this.renderer.appendChild(document.body, content);
        }
        if (!el) {
            el = this.renderer.createElement('style');
            this.renderer.setAttribute(el, 'type', 'text/css');
            this.renderer.setAttribute(el, 'style-cws-print', '');
            this.renderer.appendChild(document.head, el);
            const text = this.renderer.createText(this.style);
            this.renderer.appendChild(el, text);
        }
        if(template){
            content.innerHTML = template.innerHTML;
            window.print();
        }
    }

}
