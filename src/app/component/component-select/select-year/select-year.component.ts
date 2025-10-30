import { EventEmitter } from "@angular/core";
import { Output } from "@angular/core";
import { Component, Input, OnInit } from "@angular/core";
import { FormControl, Validators } from "@angular/forms";
import * as moment from "moment";
@Component({
  selector: "component-select-year",
  templateUrl: "./select-year.component.html",
})
export class SelectYearComponent implements OnInit {
  @Input("input") object: FormControl = new FormControl();
  @Output("moduleSelectOutput") moduleSelectOutput = new EventEmitter<any>();
  @Input() isOutline: boolean = true;
  @Input() disabled: boolean = false;
  @Input() filterAllStatus: boolean = false;
  @Input() shipmented: boolean = true;
  @Input() marginBottom = 0;
  @Input() label = 0;
  @Input("dataList") dataList = [
    {
      name: "no_select",
      keys: "",
      value: 0,
    },
  ];
  @Input("id") id = "2";
  @Input() is_object_value = 0;

  validator: any = {};

  constructor() {
    const dataDateDebt = [];
    const getYear = +moment().format("YYYY");
    for (let i = getYear - 10; i <= getYear; i++) {
      dataDateDebt.push({
        name: `${i}`,
        keys: `${i}`,
        value: i,
      });
    }
    this.dataList = [...dataDateDebt];
  }

  ngOnInit(): void {
    this.validator = {
      required: this.object?.hasValidator(Validators.required) || false,
    };
    if (!this.object) this.object = new FormControl();
  }

  ngAfterViewInit(): void {}

  selectVat(): void {
    if (!this.object.value && this.dataList.length)
      this.object.setValue(this.dataList[0]["keys"]);
    const select = this.dataList.find((item: any) => {
      return item["keys"] == this.object.value;
    });
    if (select) this.moduleSelectOutput.emit(select);
  }
}
