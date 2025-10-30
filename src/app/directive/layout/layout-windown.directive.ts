import { Directive, EventEmitter, HostListener, Input, OnChanges, Output, SimpleChanges, TemplateRef, ViewContainerRef } from '@angular/core';
import { Subscription } from 'rxjs';


@Directive({
  selector: '[d-popup-window]',
})
export class PopupWindowDirective implements OnChanges {
  constructor( private viewContainer: ViewContainerRef){}

  @Input() popup_template: TemplateRef<HTMLElement> | null = null;
  @Input() isClosePopupTemplate = false;// Nếu isClosePopupTemplate == true => đóng popup
  @Input() isClosePopupByOneClick = false;

  @Input() isClick = false;
  @Input() isCustomPosition = false;
  @Input() isMultiplePopup = false; // nhiều popup trồng lên nhau. Nếu = true khi popup-win đâu anh xuất hiện popup-window con sẽ không bị tắt
  @Input() isTranslateY = true;
  @Input() isTranslateX = true;
  @Input() isTranslateXCenter = true;
  @Input() isAlwaysTranslateY = false;

  @Output() result_translateY = new EventEmitter<boolean>();

  // vị trí tương đói của popup con so với popup cha
  @Input() position_show_popup: { x: 'left' | 'center' | 'right'; y: 'top' | 'center' | 'bottom'; } = { x: 'center', y: 'bottom' };

  position_show_popup_using: { x: 'left' | 'center' | 'right'; y: 'top' | 'center' | 'bottom'; } = { x: 'center', y: 'bottom' };

  // chọn kiểu xuất hiện của popup con. Xuất hiện khi click vào popup cha hay khi hover vào popup cha
  @Input() type_show_popup: 'click' | 'hover' | undefined = 'click';
  @Input() isFixed = false;

  @Input() isPopupInformationChat = false;

  // vị trí của popup con so với cha
  @Input() add_more_x_y_position: { x: number; y: number; } = { x: 0, y: 0 };
  add_more_x_y_position_using: { x: number; y: number; } = { x: 0, y: 0 };

  @Output() e_close_popup = new EventEmitter();
  @Input() close_popup = false;

  protected widthElement = 0;
  protected heightElement = 0;


  current_popup: HTMLElement | null = null;

  private isMouseLeavePopup = true;
  private isMouseLeaveIconShowPopup = false;

  private subs = new Subscription();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['close_popup']) {
      this.closePopupClick()
      window.removeEventListener('scroll', this.clickEventChangeStateShowPopupMouseenter);
    }

    if (changes['isClosePopupTemplate']) {
      this.closePopupClick()
    }
  }

  ngAfterViewInit(): void {
    const element = this.viewContainer.element.nativeElement as HTMLElement;
    const dom_rect = element.getBoundingClientRect();
    this.widthElement = dom_rect.width;
    this.heightElement = dom_rect.height;
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
    if (!this.current_popup) return;
    try {
      document.body.removeChild(this.current_popup);
      this.e_close_popup.emit(true);
    } catch { }

    window.removeEventListener('click', this.onClickOutsideClosePopup);
    window.removeEventListener('mouseleave', this.clickEventChangeStateHidePopupMouseenter);
    window.removeEventListener('scroll', this.clickEventChangeStateShowPopupMouseenter);
  }

  @HostListener('click', ['$event'])
  clickEventChangeStateShowPopup(): void {
    
    if (this.type_show_popup === 'click') {
      if (!this.current_popup) {
        // check if current popup empty will load popup
        this.loadPopup();
        return;
      }
      let last_child_node_body = null;
      let count = document.body.childNodes.length - 1;
      while (count >= 0) {
        const element = document.body.childNodes[count] as HTMLElement;
        count--;
        if (element?.id !== 'popup-in-window') continue;
        last_child_node_body = element;
        break;
      }
      // check if current popup still alive and popup show in view is popup of other element
      if (last_child_node_body === null || last_child_node_body !== this.current_popup) {
        this.loadPopup();
        return;
      }
      this.closePopupClick();
    }
  }

  @HostListener('mouseenter', ['$event'])
  clickEventChangeStateShowPopupMouseenter(): void {
    this.isMouseLeaveIconShowPopup = false;
    setTimeout(() => {
      if (this.isMouseLeaveIconShowPopup === true) {
        return
      }

      if (this.type_show_popup === 'hover') {
        if (!this.current_popup) {
          this.loadPopup();
          return;
        }
        let last_child_node_body = null;
        let count = document.body.childNodes.length - 1;
        while (count >= 0) {
          const element = document.body.childNodes[count] as HTMLElement;
          count--;
          if (element?.id !== 'popup-in-window') continue;
          last_child_node_body = element;
          break;
        }

        if (last_child_node_body === null || last_child_node_body !== this.current_popup) {
          this.loadPopup();
          return;
        }

      }
    }, 300);

  }

  @HostListener('mouseleave', ['$event'])
  clickEventChangeStateHidePopupMouseenter(): void {

    this.isMouseLeaveIconShowPopup = true;

    if (this.type_show_popup === 'hover') {
      this.closePopupHover()
    }
  }

  @HostListener('window:click', ['$event'])
  onClickOutsideClosePopup(): void {

    if (this.isClosePopupByOneClick && this.isMouseLeaveIconShowPopup && this.isMouseLeavePopup) {
      this.closePopupClick();
    }
  }

  closePopupHover(): void {
    setTimeout(() => {
      if (this.isMouseLeaveIconShowPopup && this.isMouseLeavePopup) {
        if (!this.current_popup) return;
        this.e_close_popup.emit(true);

        if (this.current_popup.parentNode === document.body) {
          document.body.removeChild(this.current_popup);
        }

        this.current_popup = null;
      }
    }, 200);

  }

  closePopupClick(): void {
    this.ngOnDestroy()
    this.viewContainer.clear();
    if (!this.current_popup) return;
    this.e_close_popup.emit(true);
    if (this.current_popup.parentNode === document.body) {
      document.body.removeChild(this.current_popup);
    }
    this.current_popup = null;
  }

  loadPopup(): void {
    if (!this.popup_template) return;
    let last_child_node_body;
    let count = document.body.childNodes.length - 1;
    while (count >= 0) {
      const element = (document.body.childNodes[count] as HTMLElement);
      count--;
      if (element?.id !== 'popup-in-window') continue;
      last_child_node_body = element;
      break;
    }
    if (last_child_node_body && !this.isMultiplePopup) document.body.removeChild(last_child_node_body); // if other popup load before
    const embedded_view_ref = this.viewContainer.createEmbeddedView(this.popup_template);
    embedded_view_ref.detectChanges();
    let popup_element = embedded_view_ref.rootNodes[embedded_view_ref.rootNodes.length - 1];

    popup_element = this.setStyleForElement(popup_element);

    popup_element = this.setEventListener(popup_element);

    this.current_popup = popup_element;

    document.body.appendChild(popup_element);
  }

  flipUp(element: HTMLElement): void {
    element.style.transform = 'translateY(-100%)';
    this.add_more_x_y_position_using.y = -this.add_more_x_y_position.y
    this.add_more_x_y_position_using.x = this.add_more_x_y_position.x

    this.position_show_popup_using.y = "top"
    this.position_show_popup_using.x = "left"

    if (this.isPopupInformationChat) {
      this.add_more_x_y_position_using.y = -this.add_more_x_y_position.y + 30
    }
  }


  flipRightDow(element: HTMLElement): void {
    this.add_more_x_y_position_using = this.add_more_x_y_position
    this.position_show_popup_using = this.position_show_popup
  }

  flipLeft(element: HTMLElement): void {
    element.style.transform = 'translateX(-100%)';
    element.style.width = 'max-content';

    this.add_more_x_y_position_using.x = -this.add_more_x_y_position.x
    this.add_more_x_y_position_using.y = this.add_more_x_y_position.y

    this.position_show_popup_using.x = "right"
    this.position_show_popup_using.y = "bottom"
  }

  flipLeftUp(element: HTMLElement): void {

    element.style.transform = 'translate(-100%, -100%)';
    element.style.width = 'max-content';

    this.position_show_popup_using.x = "right"
    this.position_show_popup_using.y = "top"

    this.add_more_x_y_position_using.x = -this.add_more_x_y_position.x
    this.add_more_x_y_position_using.y = -this.add_more_x_y_position.y
  }

  setStyleForElement(element: HTMLElement): HTMLElement {

    const current_element = this.viewContainer.element.nativeElement as HTMLElement;
    this.add_more_x_y_position_using = { x: 0, y: 0 };
    this.position_show_popup_using = { x: 'center', y: 'bottom' };

    if (!this.isCustomPosition) {

      element.style.position = this.isFixed ? 'fixed' : 'absolute';
      // Có TranslateY
      if (this.isTranslateY) {
        // Popup nằm trên

        if (current_element.getBoundingClientRect().top > window.innerHeight / 2 || this.isAlwaysTranslateY) {
          this.result_translateY.emit(true)
          // Popup nằm trên và (không có TranslateX hoặc  có TranslateX k đủ điều kiện lật sang trái)
          if (!this.isTranslateX || current_element.getBoundingClientRect().left + 70 <= window.innerWidth / 2) {
            this.flipUp(element)

          }
          // Popup nằm trên và có TranslateX nằm bên trái
          else if (this.isTranslateX && current_element.getBoundingClientRect().left + 70 > window.innerWidth / 2) {
            this.flipLeftUp(element)
          }
        }
        // Popup nằm dưới
        else {
          this.result_translateY.emit(false)
          // Popup nằm dưới và có TranslateX nằm bên trái
          if (this.isTranslateX && current_element.getBoundingClientRect().left + 70 > window.innerWidth / 2) {
            this.flipLeft(element)
          } else {
            this.flipRightDow(element)
          }
        }
      } else if (this.isTranslateX && current_element.getBoundingClientRect().left + 70 > window.innerWidth / 2) {
        // Không có isTranslateY, có isTranslateX nằm bên trái
        this.flipLeft(element)
      }



      switch (this.position_show_popup_using.x) {
        case 'center':
          element.style.left = current_element.getBoundingClientRect().left + this.add_more_x_y_position_using.x + this.widthElement / 2 + 'px';
          break;
        case 'left':
          element.style.left = current_element.getBoundingClientRect().left + this.add_more_x_y_position_using.x + 'px';
          break;
        case 'right':
          element.style.left = current_element.getBoundingClientRect().left + this.add_more_x_y_position_using.x + this.widthElement + 'px';
          break;
      }
      switch (this.position_show_popup_using.y) {
        case 'bottom':
          element.style.top = (this.isFixed ? 0 : window.pageYOffset) + current_element.getBoundingClientRect().top + this.heightElement + this.add_more_x_y_position_using.y + 'px';
          break;
        case 'center':
          element.style.top = (this.isFixed ? 0 : window.pageYOffset) + current_element.getBoundingClientRect().top + this.add_more_x_y_position_using.y + (this.heightElement / 2) + 'px';
          break;
        case 'top':
          element.style.top = (this.isFixed ? 0 : window.pageYOffset) + current_element.getBoundingClientRect().top + this.add_more_x_y_position_using.y + 'px';
          break;
      }

      // element.style.zIndex = String(999999999999999);
      element.style.zIndex = String(99999);
    }
    element.id = 'popup-in-window';
    return element;
  }

  setEventListener(element: HTMLElement): HTMLElement {
    element.addEventListener('mouseenter', () => {
      this.isMouseLeavePopup = false;
    });
    element.addEventListener('mouseleave', () => {
      this.isMouseLeavePopup = true;
      if (this.type_show_popup === 'hover') {
        this.closePopupHover()
      }
    });
    return element;
  }
}
