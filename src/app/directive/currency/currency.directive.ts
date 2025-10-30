import {
  Directive,
  ElementRef,
  EventEmitter,
  Input,
  Output
} from "@angular/core";
import { CurrencyCode } from "~/utils";

@Directive({
  selector: "[d-input-currency]"
})
export class CurrencyDirective {
  constructor(private element: ElementRef<any>) {

  }
  @Input() currencyCode = CurrencyCode.jpy;
  @Output() e_money = new EventEmitter<number>();
  @Output() e_money_out_focus = new EventEmitter<number>();
  @Input() value = "";
  @Input() maximumFractionDigits =0;
  @Input()  actual_value = 0;
  @Input() symbol = '';


  ngOnInit(): void {
    //this.detectMoney({ value: this.value });
    const input_element = this.element.nativeElement as HTMLInputElement;
    input_element.addEventListener("keydown", (event) =>
      this.keyDownEventInputPhoneNumber(event)
    );
    input_element.addEventListener("paste", (event) =>
      this.pasteEventPastePhoneNumber(event)
    );
   // input_element.addEventListener("keyup", (event) =>
   //   this.detectMoney({ event: event })
  //  );
    input_element.addEventListener("input", (event) =>
    this.detectMoneyInput({ event: event })
  );
    input_element.addEventListener("focus", (event) =>
      this.focusInput(event)
    );
    input_element.addEventListener("focusout", (event) => {
      this.e_money_out_focus.emit(this.actual_value);
    }
     
  );
  }

  //==========================DOM EVENT FUNCTION==========================

  focusInput(e: Event): void {
    const element = e.target as HTMLInputElement;
    if (+element.value == 0) element.select();
  }

  pasteEventPastePhoneNumber(event: ClipboardEvent): void {
    const data = event.clipboardData?.getData("text") || '';
    let result = "";
    if(this.currencyCode ==CurrencyCode.vnd ){
      result = data.replace(/[.|\s]/g, "");
      result = result.replace(",", ".");
    }else{
      result = data.replace(/[,|\s]/g, "");
    }
    if (isNaN(Number(result))) {
      event.preventDefault();
    }
    // if (isNaN(Number(event.clipboardData?.getData("text")))) {
    //   event.preventDefault();
    // }
  }

  keyDownEventInputPhoneNumber(event: KeyboardEvent): void {
    console.log(this.maximumFractionDigits);
    
    const input = this.element.nativeElement as HTMLInputElement;

    if (this.isMoveKey(event)) return;
    if (event.key === "Tab") return;
    if (event.key === "Enter") return;
    if (event.ctrlKey) return;
    if (event.metaKey) return;
    if (event.key === "," && this.currencyCode == CurrencyCode.vnd) {
      if (!input.value.includes(",")) return;
    }
    if (event.key === "." && this.currencyCode != CurrencyCode.vnd) {
      if (!input.value.includes(".")) return;
    }
    if (!this.isValidKeydownNumber(event)) {
      event.preventDefault();
      return;
    }
  } 

  detectMoneyInput(d: { event?: any;value?: string;  }) {
    const input = this.element.nativeElement as HTMLInputElement;
  //  let data = d.value ? d.value + '' : input.value + '';
    const data =  input.value + '';
    let c = '';
    let result = "";
    if(this.currencyCode == CurrencyCode.vnd ){
      c = ",";
      result = data.replace(/[.|\s]/g, "");
      result = result.replace(",", ".");
    }else{
      c =  ".";
      result = data.replace(/[,|\s]/g, "");
    }

    const num_after = "1" + "0".repeat(this.maximumFractionDigits || 0);

    const isLast:boolean = result.includes('.')?true:false;
    const last = (result.split('.')[1] || '').slice(0, this.maximumFractionDigits || 0);

 
  
    
    this.e_money.emit(isNaN(Number(result))?0:last.length<=(this.maximumFractionDigits || 0)? Number(result):Number((Math.floor(Number(result)*Number(num_after))/Number(num_after)).toFixed(this.maximumFractionDigits || 0)));
    this.actual_value =isNaN(Number(result))?0:Math.floor(Number(result)*Number(num_after))/Number(num_after);



    if (d.event && d.event.key == c && data.includes(c) && !last ) {
      return;
    }


    if(isNaN(Number(result.split('.')[0]))){
      result = '0';
      this.e_money.emit(0);
      this.actual_value = 0;
    }else{
      result = Number(result.split('.')[0]).toLocaleString(this.currencyCode == CurrencyCode.vnd?'vi-VN':'ja-JP', {
        maximumFractionDigits: this.maximumFractionDigits || 0,
      });
    }
    d.event.preventDefault();

  

    input.value = isLast ? result + c + last : result;

   
  }

  // detectMoney(d: { value?: string; event?: KeyboardEvent }) {
  //   let input = this.element.nativeElement as HTMLInputElement;
  //   let data = d.value ? d.value + '' : input.value + '';
  //   let c:string = '';
  //   let result = "";
  //   if(this.currencyCode == environment.currency_code_vn ){
  //     c = ",";
  //     result = data.replace(/[.|\s]/g, "");
  //     result = result.replace(",", ".");
  //   }else{
  //     c =  ".";
  //     result = data.replace(/[,|\s]/g, "");
  //   }

  //   const last = (result.split('.')[1] || '').slice(0, this.maximumFractionDigits || 6);
  //   if (d.event && d.event.key == c && data.includes(c) && !last ) {
  //     return;
  //   }

  //   this.e_money.emit(Number(result));
  //   this.actual_value = Number(result);
  //   if(isNaN(Number(result.split('.')[0]))){
  //     result = '0';
  //   }else{
  //     result = Number(result.split('.')[0]).toLocaleString(this.currencyCode == environment.currency_code_vn?'vi-VN':'ja-JP', {
  //       maximumFractionDigits: this.maximumFractionDigits,
  //     });
  //   }

  //   input.value = last ? result + c + last : result;
  // }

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
