import { finalize, take } from "rxjs/operators";
import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { Form, FormControl, Validators } from "@angular/forms";
import { globals } from "~/common-globals";
import { Hrm_DisciplineService } from "~/services/api/hrm/discipline.service";
import { config } from "rxjs";
import { Config_ConfigDisciplineService } from "~/services/api/config/config_discipline.service";

@Component({
  selector: "component-select-discipline",
  templateUrl: "./select-discipline.component.html",
})
export class SelectDisciplineComponent implements OnInit {
  constructor(private globals: globals) {}
  dataList: any[] = [];

  @Input("input") object: FormControl;
  @Input() label = "";
  @Input() disabled = false;
  @Input() isAddNull = false;

  @Input() validator: { required?: boolean } = {};

  @Output() e_output = new EventEmitter<any>();

  ngOnInit(): void {
    this.send();
    this.validator = {
      required: this.object?.hasValidator(Validators.required) || false,
    };
  }

  send = () => {
    Config_ConfigDisciplineService.get_list$({
      lastId: this.globals.lastIdDefault,
      keySearch: "",
      start_date: "",
      end_date: "",
    })
      .pipe(
        take(1),
        finalize(() => {})
      )
      .subscribe((res) => {
        this.dataList = res.data;
        console.log('discipline', this.dataList);
        if (this.isAddNull) {
          this.dataList = [
           
            ...this.dataList,
          ];
        }
        if (!this.dataList.length) return;

        if (this.object.value) {
          const select = this.dataList.find((item) => {
            return item.id == this.object.value;
          });
          console.log('select', select);
          this.e_output.emit(select);
        }
      });
  };
}
