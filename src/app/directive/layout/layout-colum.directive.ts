import { Directive, ElementRef, Input, OnInit } from "@angular/core";

@Directive({
    selector: '[d-layout-column]'
})
export class LayoutColumDirective implements OnInit {

    @Input() positionTop = '120px';
    @Input() firstClassFrom= 'col-md-9';
    @Input() firstClassTo= 'col-md-12';
    @Input() lastClassFrom= 'col-md-3';
    @Input() lastClassTo= 'col-md-0';
    @Input() isRightToLeft = false;

    protected icon_first_element: HTMLElement | null = null;
    protected icon_last_element: HTMLElement | null = null;

    isShowLastElement = true;

    constructor(
        private element: ElementRef<HTMLElement>,
    ) { }

    ngOnInit(): void {
        this.settingPositionIconScrollHandler();
    }

    ngAfterViewInit(): void {

    }

    //========================HANDLE VIEW FUNCTION========================

    addCSSToIconScroll(element: HTMLElement): HTMLElement {
        element.style.position = 'absolute';
        element.style.top = this.positionTop;
        element.style.zIndex ='999';
        return element;
    }


    settingPositionIconScrollHandler(): void {
        const container_element = this.element.nativeElement ;
        const first_element = !this.isRightToLeft?container_element.childNodes[0] as HTMLElement: container_element.childNodes[1] as HTMLElement;
        const last_element = !this.isRightToLeft?container_element.childNodes[1] as HTMLElement:container_element.childNodes[0] as HTMLElement;

       if(!this.isRightToLeft){
        first_element.style.transition='all 0.2s linear';
        last_element.style.transition='all 0.2s linear';
       }

        this.settingPositionIconElementLast(first_element,last_element);
        this.settingPositionIconElementFirst(first_element,last_element);
    }

    settingPositionIconElementLast(first_element:HTMLElement, last_element:HTMLElement): void {
        let icon_left = this.createIconElement();
        icon_left = this.addCSSToIconScroll(icon_left);
        if(!this.isRightToLeft){
            icon_left.style.left = '-10px';
        }else{
            icon_left.style.right = '-10px';
            icon_left.style.transform = 'rotate(-180deg)';
        }
       
        icon_left.addEventListener('click', () => {
            this.clickEventIconElementLast(first_element,last_element);
        });
        this.icon_last_element = icon_left;
        last_element.appendChild(icon_left);


    }

    settingPositionIconElementFirst(first_element:HTMLElement, last_element:HTMLElement): void {
        let icon_right = this.createIconElement();
        icon_right = this.addCSSToIconScroll(icon_right);
 
        if(!this.isRightToLeft){

            icon_right.style.right = '-10px';
            icon_right.style.transform = 'rotate(-180deg)';
            
        }else{
            icon_right.style.left = '-10px';
        }
        icon_right.style.display ='none';
        icon_right.addEventListener('click', () => {
            this.clickEventIconElementFirst(first_element,last_element);
        });
        this.icon_first_element = icon_right;
        first_element.appendChild(icon_right);
    }

    createDivContainerIcon(): HTMLDivElement {
        const div = document.createElement('div');
        div.style.width = '1.2rem';
        div.style.height = '3rem';
        div.style.minHeight = '3rem';
        div.style.display = 'grid';
        div.style.placeContent = 'center';
        div.style.backgroundColor = 'white';
        div.style.borderRadius = '0 0.7rem 0.7rem 0';
        div.style.boxShadow = 'rgb(0, 0, 0) 1px 1px 3px -2px';
        div.style.userSelect = 'none';
        div.style.cursor = 'pointer';
        return div;
    }

    createIconSVG(): HTMLOrSVGElement {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '12');
        svg.setAttribute('height', '20');
        svg.setAttribute('viewBox', '0 0 20 20');
        svg.setAttribute('fill', 'none');
        svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('fill', 'green');
        path.setAttribute('d', 'M0.244908 22.1855C0.245249 21.7989 0.399116 21.4282 0.672684 21.155L8.13157 13.6961C8.35734 13.4704 8.53643 13.2024 8.65862 12.9075C8.7808 12.6126 8.84369 12.2964 8.84369 11.9772C8.84369 11.658 8.7808 11.3419 8.65862 11.0469C8.53643 10.752 8.35734 10.484 8.13157 10.2583L0.682406 2.80915C0.416759 2.5341 0.269767 2.16573 0.273089 1.78335C0.276412 1.40098 0.429784 1.03522 0.70017 0.764831C0.970557 0.494443 1.33633 0.341071 1.7187 0.337748C2.10107 0.334426 2.46944 0.481418 2.74449 0.747065L10.1937 8.1904C11.1953 9.19399 11.7578 10.554 11.7578 11.9719C11.7578 13.3897 11.1953 14.7497 10.1937 15.7533L2.73477 23.2171C2.53082 23.4211 2.27091 23.5601 1.98793 23.6165C1.70495 23.6728 1.41163 23.6439 1.14507 23.5335C0.878515 23.4231 0.650706 23.236 0.490471 22.9961C0.330236 22.7561 0.244778 22.4741 0.244908 22.1855Z');
        svg.appendChild(path);
        return svg;
    }

    createIconElement(): HTMLElement {
        const div = this.createDivContainerIcon();
        const svg = this.createIconSVG() as HTMLElement;
        div.appendChild(svg);
        return div;
    }

    //================================DOM EVENT FUNCTION================================

    protected clickEventIconElementFirst(first_element:HTMLElement, last_element:HTMLElement): void {
        first_element.style.maxWidth = '';
        first_element.style.width = '';
        first_element.style.flex = '';
        setTimeout(()=>{
            last_element.classList.remove('d-none');
        },!this.isRightToLeft?200:0);

        if(this.icon_first_element){
            this.icon_first_element.style.display='none';
        }
    }

    protected clickEventIconElementLast(first_element:HTMLElement, last_element:HTMLElement): void {
        first_element.style.maxWidth = '100%';
        first_element.style.width = '100%';
        first_element.style.flex = 'unset';
        last_element.classList.add('d-none');
        
        if(this.icon_first_element){
            this.icon_first_element.style.display='grid';
        }
    }

}
