import { Component, Input, OnInit, Output, EventEmitter } from "@angular/core";
import { DateUtils, NumberUtils } from "~/utils";
import { ColsTable } from "~/utils/models/table.interface";

@Component({
  selector: "app-item-td",
  templateUrl: "./item-td.component.html",
  styleUrls: ["./item-td.component.scss"],
})
export class ItemTdComponent implements OnInit {
  constructor() {}

  @Input() data: any;
  @Input() index: number = 0;
  @Input() index_field: number = 0;
  @Input() col: Partial<ColsTable<any>>;
  @Input() currencyCode: string = "";
  @Input() symbol: string = "";
  @Input() maxFieldRow: number = 1;
  @Input() action: {
    label: string;
    action: string;
    type: string;
    disabled: boolean;
    icon: string;
    color: string;
  }[] = [];
  @Output() on_action = new EventEmitter();
  ngOnInit(): void {

  }
  onEmit(data: any, action: string, col: Partial<ColsTable<any>>) {

    this.on_action.emit({
      data: data,
      action: action,
      col: col,
      index: this.index,
      index_field: this.index_field,
    });
  }
  getValue<T>(obj: T, path: any): any {
    let type = this.col.type;
    if (this.col.child_field?.length) {
      path = this.col.child_field[this.index_field].field;
      type = this.col.child_field[this.index_field].type;
    }

    let value = path.split(".").reduce((acc, key) => acc && acc[key], obj);

    switch (type) {
      case "index":
        return this.index + 1;
      case "number":
        return NumberUtils.formatQuantity(value, 2);
      case "date":
        return DateUtils.formatDate({ date: value });
      case "datetime":
        return DateUtils.formatDate({
          date: value,
          formatIn: "YYYYMMDDHHMMSS",
          formatOut: "DD/MM/YYYY HH:mm:ss",
        });
      case "vat":
        return value + "%";
      case "percent":
        return NumberUtils.formatQuantity(value) + "%";
      case "money":
        return (
          (obj["symbol"] || this.symbol) +
          NumberUtils.formatPrice({
            price: value,
            code: obj["code"] || this.currencyCode,
          })
        );
      default:
        return value || "";
    }
  }
}

// | "money" // Dùng code và symbol của dòng dữ liệu , chính là field của dòng dữ liệu
// | "currency" // Dùng code và symbol cố định được truyền thẳng từ table
// | "object"
// | "status"
// | "custom"
// | "currency"
// | "money"
// | "checkbox"
// | "file"
// | "link"
// | "action"
// | "time"
// | "QR"
// | "attribute"
// | "code"
// | "report"
// | "controls"
