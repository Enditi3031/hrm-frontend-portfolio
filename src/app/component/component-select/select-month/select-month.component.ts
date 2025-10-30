import { EventEmitter } from "@angular/core";
import { Output } from "@angular/core";
import { Component, Input, OnInit } from "@angular/core";
import { FormControl, Validators } from "@angular/forms";
import { globals } from "~/common-globals";
@Component({
  selector: "component-select-month",
  templateUrl: "./select-month.component.html",
})
export class SelectMonthComponent implements OnInit {
  constructor(private globals: globals) {}

  dataList: any[] = [];
  isOutline:boolean=false;
  @Input("input") object: FormControl;
  @Input() label = "";
  @Input() disabled = false;
  @Input() isAddNull = false;

  @Input() validator: { required?: boolean } = {};

  @Output() e_output = new EventEmitter<any>();

  ngOnInit(): void {
    this.loadData();
    this.validator = {
      required: this.object?.hasValidator(Validators.required) || false,
    };
  }
  private loadData(): void {
    this.dataList = [];
    if (this.isAddNull) {
      this.dataList = [{ id: 0, name: "Không chọn" }, ...this.dataList];
    }
  }
}
