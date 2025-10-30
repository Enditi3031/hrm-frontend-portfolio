import { globals } from "./../../../common-globals";
import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { FormControl, Validators } from "@angular/forms";
import { finalize, take } from "rxjs/operators";
import { Config_WorkTime_TypeService } from "~/services/api/config/config_worktime_type.service";
import { Hrm_StaffService } from "~/services/api/hrm";
import { DateUtils } from "~/utils";

@Component({
  selector: "component-select-work-time-type",
  templateUrl: "./select-work-time-type.component.html",
})
export class SelectWorkTimeTypeComponent implements OnInit {
  constructor(private globals: globals) {}

  dataList: any[] = [];

  @Input("input") object: FormControl;
  @Input() label = "";
  @Input() disabled = false;
  @Input() isAddNull = false;

  @Input() validator: { required?: boolean } = {};
  @Input() selectedName: string = "";
  @Output() e_output = new EventEmitter<any>();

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
        this.dataList = res.data;
        if (this.isAddNull) {
          this.dataList = [
           
            ...this.dataList,
          ];
        }
        //   if (!this.dataList.length) return;

        //   if (this.object.value) {
        //       const select = this.dataList.find((item) => {
        //           return item.id == this.object.value
        //       });
        //       this.e_output.emit(select);
        //   }
        if (this.selectedName) {
          const found = this.dataList.find(
            (x) => x.nameWorkTimeType === this.selectedName
          );
          if (found) {
            this.object.setValue(found.id); // gán id vào formControl
            this.e_output.emit(found); // emit luôn object
          }
        }
      });
  };
}
