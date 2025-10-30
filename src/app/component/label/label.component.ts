import {
  Component,
  OnInit,
  Input,
  OnChanges,
  SimpleChanges,
} from "@angular/core";
import * as moment from "moment";
import { CurrencyCode, CurrencySymbol } from "~/utils";

@Component({
  selector: "component-label",
  templateUrl: "./label.component.html",
  styleUrls: ["./label.component.scss"],
})
export class LabelComponent implements OnInit, OnChanges {
  @Input() type = "text";
  @Input() title = "";
  @Input() icon = "";
  @Input() between = false;
  @Input() position = "left";
  @Input() value = "";
  @Input() hin = "";
  @Input() val = -1;
  @Input() class = "";
  @Input() money: any = {
    code: CurrencyCode.vnd,
    symbol: CurrencySymbol.vnd,
  };
  @Input() maximumFractionDigits = 2;
  moneyValue = "";
  local = "vi-VN";

  constructor() {}

  ngOnInit(): void {}

  ngOnChanges(changes: SimpleChanges): void {
    switch (this.type) {
      case "email":
        this.icon = "email";
        break;
      case "phone":
        this.icon = "call";
        break;
      case "code":
        this.icon = "code";
        break;
      case "money":
        break;

      case "date":
        this.icon = "calendar_month";
        this.value = this.value
          ? moment(this.value, "YYYYMMDD").format("DD/MM/YYYY")
          : "../../..";
        break;

      case "custom":
        this.icon = this.icon;
        break;

      default:
        this.money = {};
        break;
    }

    if (changes["value"] || changes["money"]) {
      if (this.type == "money") {
        this.detectLocal();
        setTimeout(() => {
          this.moneyValue = this.value
            ? (+this.value || 0).toLocaleString(this.local, {
                maximumFractionDigits: this.maximumFractionDigits,
              })
            : "0";
        }, 0);
      }
    }
  }

  detectLocal(): void {
    switch (this.money.code) {
      case "VND":
        this.local = "vi-VN";
        break;
      case "USD":
        this.local = "en-US";
        break;
      case "JPY":
        this.local = "ja-JP";
        break;
      default:
        this.local = "vi-VN";
        break;
    }
  }
}
