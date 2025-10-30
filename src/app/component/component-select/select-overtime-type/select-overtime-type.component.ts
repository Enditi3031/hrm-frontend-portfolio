import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormControl, Validators } from "@angular/forms";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";

import { IAllowance, IWorkTimeType } from "~/services/api/config";
import { Config_AllowanceService } from "~/services/api/config/config_allowance.service";
import { Config_WorkTime_TypeService } from "~/services/api/config/config_worktime_type.service";
import { DateUtils } from "~/utils";

@Component({
  selector: "component-select-work-overtime-type",
  templateUrl: "./select-overtime-type.component.html",
})
export class SelectWorkOvertimeType {
  constructor(private globals: globals) {}

  @Input("input") object: FormControl;
  @Input() label = "";
  @Input() disabled = false;
  @Input() isAddNull = false;
  @Output() e_output = new EventEmitter<IWorkTimeType>();
  public dataList: IWorkTimeType[] = [];
  validator: any = {};

  ngOnInit(): void {
    this.send();
    this.validator = {
      required: this.object?.hasValidator(Validators.required) || false,
    };
  }
  formatTime(time: string): string {
    if (!time) return "--:--:--";
    return DateUtils.formatDate({
      date: time,
      formatIn: "HHmmss",
      formatOut: "HH:mm",
    });
  }
  send = () => {
    Config_WorkTime_TypeService.get_list$({
      lastId: this.globals.lastIdDefault,
      keySearch: "",
    })
      .pipe(
        take(1),
        finalize(() => {})
      )
      .subscribe((res) => {
        this.dataList = res.data
          .filter((value) => value.salary_coefficient !== 1)
          .sort((a, b) => a.salary_coefficient - b.salary_coefficient);
        if (this.isAddNull) {
          this.dataList = [...this.dataList];
        }
        if (!this.dataList.length) return;
        if (!this.object.value) {
        this.object.setValue(this.dataList[0].id);
        this.e_output.emit(this.dataList[0]);
      } else {
        const select = this.dataList.find((item) => item.id === this.object.value);
        this.e_output.emit(select);
      }
        // if (this.object.value) {
        //   const select = this.dataList.find((item) => {
        //     return item.id == this.object.value;
        //   });
        //   this.e_output.emit(select);
        // }
      });
  };
}
