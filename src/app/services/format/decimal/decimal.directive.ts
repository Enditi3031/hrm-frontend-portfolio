import { Directive, ElementRef, HostListener, Input } from "@angular/core";
import { FormControlName } from "@angular/forms";
import { globals } from "src/app/common-globals";
import { decimalPoint } from "src/app/component/typings";

@Directive({
  selector: "[ServiceFormatDecimalDirective]",
  providers: [FormControlName],
})
export class DecimalDirective {
  @Input() isNegative: any;

  @Input() isEN: any;

  constructor(
    public el: ElementRef,
    public crl: FormControlName,
    public globals: globals
  ) {}

  @HostListener("keyup") keupValue() {
    let val: string = this.el.nativeElement.value || "";
    const regx = this.isNegative ? /[^0-9\.\,\-]+/g : /[^0-9\.\,]+/g;
    val = val.replace(regx, "");
    this.el.nativeElement.value = val;
    // this.el.nativeElement.value = this.el.nativeElement.value.replace(regx, "");
    this.changes();
  }

  changes = () => {
    const negative = this.el.nativeElement.value.charAt(0) == "-" ? true : false;

    const splitBefore = this.isEN ? "." : ",";
    const split = this.el.nativeElement.value.toString().split(splitBefore);

    const regxBefore = this.isEN ? /\,/g : /\./g;
    const value = split[0].replace(regxBefore, "");

    const regxAfter = this.isEN ? /\./g : /\,/g;
    const type = this.isEN ? "en" : "vi";

    const res = isNaN(value) ? "" : value;
    const result =
      negative && this.el.nativeElement.value.length == 1
        ? value
        : Number(res).toLocaleString(type) +
        (split.length > 1
          ? splitBefore +
          this.el.nativeElement.value
            .substring(
              split[0].length + 1,
              this.el.nativeElement.value.length
            )
            .replace(regxAfter, "")
            .substring(
              0,
              2
            )
          : "");

    console.log(result);
    console.log(
      "🚀 ~ file: decimal.directive.ts:59 ~ DecimalDirective ~ this.globals.decimalPoint:",
      this.globals.decimalPoint
    );

    if (this.crl["_added"]) {
      this.crl.control.setValue(result);
    }
    this.el.nativeElement.value = result;
  }
}
