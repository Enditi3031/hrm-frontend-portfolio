import { Directive, ElementRef, Input, OnInit } from "@angular/core";

@Directive({
    selector: '[d-horizontal-scroll]'
})
export class HorizontalScrollDirective implements OnInit {
    @Input() paddingContainer = 0;
    @Input() columnGap = 0;
    @Input() numberItemScroll = 0;
    @Input() lengthUlList = 0;
    protected widthOfOneItemInList = 0;

    protected currentItemScroll = 0;

    protected maxItemCanScroll = -1;

    protected icon_left_element: HTMLElement | null = null;
    protected icon_right_element: HTMLElement | null = null;

    protected numberItemCanViewInTimeBeforeMinusColumnGap = 0;
    protected numberItemCanViewInTimeAfterMinusColumnGap = 0;

    constructor(
        private element: ElementRef<HTMLElement>,
    ) { }

    ngOnInit(): void {
        this.settingPositionIconScrollHandler();
        if(this.icon_left_element) this.icon_left_element.style.display = 'none';
    }

    ngAfterViewInit(): void {
        setTimeout(() => {
            this.calcWidthOneItemOfList();
            this.calcNumberItemCanViewInTime(); // need call before function calcMaxItemCanScroll run
            this.calcMaxItemCanScroll();
            if(this.lengthUlList <= this.numberItemCanViewInTimeBeforeMinusColumnGap && this.icon_right_element) this.icon_right_element.style.display = 'none';
            else if(this.icon_right_element) this.icon_right_element.style.display = 'grid';
        }, 800);
    }

    //========================HANDLE VIEW FUNCTION========================

    addCSSToIconScroll(element: HTMLElement): HTMLElement {
        element.style.position = 'absolute';
        element.style.top = '50%';
        element.style.transform = 'translateY(-50%)';
        return element;
    }

    calcWidthOneItemOfList(): void {
        const container_horizontal_element = this.element.nativeElement ;
        const ul_element = container_horizontal_element.childNodes[0] as HTMLElement;
        this.widthOfOneItemInList = (ul_element.childNodes[0] as HTMLElement).clientWidth;
    }

    calcMaxItemCanScroll(): void {
        this.maxItemCanScroll = this.lengthUlList - this.numberItemCanViewInTimeAfterMinusColumnGap;
    }

    calcNumberItemCanViewInTime(): void {
        const container_horizontal_element = this.element.nativeElement ;
        const ul_element = container_horizontal_element.childNodes[0] as HTMLElement;

        const widthOfContainerListItemInClientWidth = (ul_element.clientWidth - this.paddingContainer);
        const numberItemCanViewInOneTimeBeforeMinusColumnGap: number = widthOfContainerListItemInClientWidth / this.widthOfOneItemInList;
        const sumPaddingInTimeContainerListItem = (numberItemCanViewInOneTimeBeforeMinusColumnGap * this.columnGap - 1);
        const sumWidthOfItemCanViewInOneTime: number = widthOfContainerListItemInClientWidth - sumPaddingInTimeContainerListItem;
        const numberItemCanViewInOneTimeAfterMinusColumnGap = sumWidthOfItemCanViewInOneTime / this.widthOfOneItemInList;
        this.numberItemCanViewInTimeBeforeMinusColumnGap = numberItemCanViewInOneTimeBeforeMinusColumnGap;
        this.numberItemCanViewInTimeAfterMinusColumnGap = numberItemCanViewInOneTimeAfterMinusColumnGap;
    }

    calcUlElementLength(): void {
        const container_horizontal_element = this.element.nativeElement ;
        const ul_element = container_horizontal_element.childNodes[0] as HTMLElement;
        let count = 0;
        ul_element.childNodes.forEach(element => {
            if (element.nodeName === '#comment') count++;
        });
        this.lengthUlList = ul_element.childNodes.length - count;
    }

    settingPositionIconScrollHandler(): void {
        const container_horizontal_element = this.element.nativeElement ;
        container_horizontal_element.style.position = 'relative';
        this.settingPositionIconScrolLLeft(container_horizontal_element);
        this.settingPositionIconScrolLRight(container_horizontal_element);
    }

    settingPositionIconScrolLLeft(container_horizontal_element: HTMLElement): void {
        let icon_left = this.createIconScrollLeft();
        icon_left = this.addCSSToIconScroll(icon_left);
        icon_left.style.left = '0';
        icon_left.addEventListener('click', () => {
            this.clickEventIconLeftMoveToLeft(container_horizontal_element);
        });
        this.icon_left_element = icon_left;
        container_horizontal_element.appendChild(icon_left);
    }

    settingPositionIconScrolLRight(container_horizontal_element: HTMLElement): void {
        let icon_right = this.createIconScrollLeft();
        icon_right = this.addCSSToIconScroll(icon_right);
        icon_right.style.right = '0';
        icon_right.style.transform = 'translateY(-50%) rotate(-180deg)';
        icon_right.addEventListener('click', () => {
            this.clickEventIconRightMoveToRight(container_horizontal_element);
        });
        this.icon_right_element = icon_right;
        container_horizontal_element.appendChild(icon_right);
    }

    createDivContainerIcon(): HTMLDivElement {
        const div = document.createElement('div');
        div.style.width = '1.5rem';
        div.style.height = '3rem';
        div.style.minHeight = '3rem';
        div.style.display = 'grid';
        div.style.placeContent = 'center';
        div.style.backgroundColor = 'rgba(40, 40, 43, 0.24)';
        div.style.borderRadius = '0 1rem 1rem 0';
        div.style.boxShadow = '0px 0px 16px rgba(0, 0, 0, 0.04)';
        div.style.userSelect = 'none';
        div.style.cursor = 'pointer';
        return div;
    }

    createIconSVG(): HTMLOrSVGElement {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '20');
        svg.setAttribute('height', '20');
        svg.setAttribute('viewBox', '0 0 20 20');
        svg.setAttribute('fill', 'none');
        svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('fill', 'white');
        path.setAttribute('d', 'M14.9342 1.25447C14.9339 1.58588 14.802 1.90361 14.5675 2.13781L8.17415 8.53114C7.98064 8.7246 7.82713 8.95429 7.7224 9.20709C7.61767 9.45989 7.56376 9.73084 7.56376 10.0045C7.56376 10.2781 7.61767 10.5491 7.7224 10.8019C7.82713 11.0547 7.98064 11.2843 8.17415 11.4778L14.5592 17.8628C14.7869 18.0986 14.9128 18.4143 14.91 18.7421C14.9071 19.0698 14.7757 19.3833 14.5439 19.6151C14.3122 19.8468 13.9987 19.9783 13.6709 19.9812C13.3432 19.984 13.0274 19.858 12.7917 19.6303L6.40665 13.2503C5.54812 12.3901 5.06595 11.2244 5.06595 10.0091C5.06595 8.79372 5.54812 7.62803 6.40665 6.76781L12.8 0.370307C12.9748 0.195377 13.1976 0.0762347 13.4401 0.0279562C13.6827 -0.0203222 13.9341 0.00443291 14.1626 0.0990892C14.3911 0.193745 14.5863 0.354048 14.7237 0.559714C14.861 0.76538 14.9343 1.00716 14.9342 1.25447V1.25447Z');
        svg.appendChild(path);
        return svg;
    }

    createIconScrollLeft(): HTMLElement {
        const div = this.createDivContainerIcon();
        const svg = this.createIconSVG() as HTMLElement;
        div.appendChild(svg);
        return div;
    }

    createIconScrollRight(): HTMLOrSVGElement {
        const div = this.createDivContainerIcon();
        div.style.transform = 'rotate(-180deg)';
        const svg = this.createIconSVG() as HTMLElement;
        div.appendChild(svg);
        return div;
    }

    //================================DOM EVENT FUNCTION================================

    protected clickEventIconRightMoveToRight(container_horizontal_element: HTMLElement): void {
        if (this.currentItemScroll === this.lengthUlList) return;
        if (this.maxItemCanScroll <= this.currentItemScroll) return;
        if(this.icon_left_element) this.icon_left_element.style.display = 'grid'; // visible icon scroll left
        this.currentItemScroll += this.numberItemScroll;
        const isViewShowAllItemInList = this.lengthUlList - this.currentItemScroll <= this.numberItemCanViewInTimeBeforeMinusColumnGap;
        if(isViewShowAllItemInList && this.icon_right_element) this.icon_right_element.style.display = 'none';
        const sumWidthColumnGapOfCurrentItemScroll = ((this.currentItemScroll) * this.columnGap);
        const sumWidthCurrentItemInList = (this.currentItemScroll * this.widthOfOneItemInList);
        const sumWidthToScroll = sumWidthCurrentItemInList + sumWidthColumnGapOfCurrentItemScroll + this.paddingContainer;
        (container_horizontal_element.childNodes[0] as HTMLElement).scrollTo({
            left: sumWidthToScroll,
            behavior: 'smooth'
        });
    }

    protected clickEventIconLeftMoveToLeft(container_horizontal_element: HTMLElement): void {
        if (this.widthOfOneItemInList === 0) this.calcWidthOneItemOfList();
        if (this.currentItemScroll === 0) return;
        if(this.icon_right_element) this.icon_right_element.style.display = 'grid'; // visible icon scroll left
        this.currentItemScroll -= this.numberItemScroll;
        const sumWidthColumnGapOfCurrentItemScroll = ((this.currentItemScroll) * this.columnGap);
        const sumWidthCurrentItemInList = (this.currentItemScroll * this.widthOfOneItemInList);
        let sumWidthToScroll = sumWidthCurrentItemInList + sumWidthColumnGapOfCurrentItemScroll + this.paddingContainer;
        if(this.currentItemScroll === 0 && this.icon_left_element) this.icon_left_element.style.display = 'none';
        if (this.currentItemScroll === 0) sumWidthToScroll -= this.paddingContainer;

        (container_horizontal_element.childNodes[0] as HTMLElement).scrollTo({
            left: sumWidthToScroll,
            behavior: 'smooth'
        });
    }

}
