import {
    Directive,
    ElementRef,
    Input,
  } from "@angular/core";
  
  @Directive({
    selector: "[d-input-number]"
  })
  export class NumberDirective  {
    constructor(private element: ElementRef<any>) {}

    ngOnInit(): void {
      const input_element = this.element.nativeElement as HTMLInputElement;
      input_element.addEventListener("keydown", (event) =>
        this.keyDownEventInputPhoneNumber(event)
      );
      input_element.addEventListener("paste", (event) =>
        this.pasteEventPastePhoneNumber(event)
      );

      input_element.addEventListener("focus", (event) =>
      this.focusInput(event)
    );
    }
  
    //==========================DOM EVENT FUNCTION==========================

    focusInput(e: Event): void {
      const element = e.target as HTMLInputElement;
      if (+element.value == 0) element.select();
  }
  
    pasteEventPastePhoneNumber(event: ClipboardEvent): void {
      if (isNaN(Number(event.clipboardData?.getData("text")))) {
        event.preventDefault();
      }
    }
  
    keyDownEventInputPhoneNumber(event: KeyboardEvent): void {
      if (this.isMoveKey(event)) return;
      if (event.key === "Tab") return;
      if (event.key === "Enter") return;
      if (event.ctrlKey) return;
      if(event.metaKey) return;
      if (!this.isValidKeydownNumber(event)) {
        event.preventDefault();
        return;
      }
    }
  
    //============================SUPPORT FUNCTION============================
  
    isValidKeydownNumber(event: KeyboardEvent): boolean {
      return (
        (!isNaN(Number(event.key)) && event.key != "-") ||
        this.isBackSpaceAndMovePressButton(event.key) ||
        event.ctrlKey || event.metaKey
      );
    }
  
    isBackSpaceAndMovePressButton(key: string): boolean {
      if (key == "Backspace" || key == "ArrowRight" || key == "ArrowLeft")
        return true;
      return false;
    }
  
    isMoveKey(event: KeyboardEvent): boolean {
      return event.key === "ArrowRight" || event.key === "ArrowLeft";
    }
  
    isSelectSomeText(event: KeyboardEvent): boolean {
      const element = event.target as HTMLInputElement;
      return (element.selectionEnd || 0) - (element.selectionStart || 0) != 0;
    }
  }
  