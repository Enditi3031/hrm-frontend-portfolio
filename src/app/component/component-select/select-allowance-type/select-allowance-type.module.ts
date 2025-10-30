import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormControl, Validators } from "@angular/forms";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";

import { IAllowance } from "~/services/api/config";
import { Config_AllowanceService } from "~/services/api/config/config_allowance.service";


@Component({
  selector: "component-select-allowance-type",
  templateUrl: "./select-allowance-type.html",
})
export class SelectAllowanceType {
  constructor(private globals: globals) {}

  @Input("input") object: FormControl;
  @Input() label = "";
  @Input() disabled = false;
  @Input() isAddNull = false;
  @Output() e_output = new EventEmitter<IAllowance>();
  public dataList: IAllowance[] = [];
  validator: any = {};

  ngOnInit(): void {
    this.send();
    this.validator = {
      required: this.object?.hasValidator(Validators.required) || false,
    };
  }

  send = () => {
    Config_AllowanceService.get_list$({
      lastId: this.globals.lastIdDefault,
      keySearch: "",
      start_date: "",
      end_date: ""
    })
      .pipe(
        take(1),
        finalize(() => {})
      )
      .subscribe((res) => {
        this.dataList = res.data;
        if (this.isAddNull) {
          this.dataList = [
            {
              id: 0,
              name: "",
              note: "",
              type_allowance: "",
              deducted_by: "",
              amount: 0,
              last_staff_name: "",
              last_date: "",
              code:""
            },
            ...this.dataList,
          ];
        }
        if (!this.dataList.length) return;

        if (this.object.value) {
          const select = this.dataList.find((item) => {
            return item.id == this.object.value;
          });
          this.e_output.emit(select);
        }
      });
  };
}
