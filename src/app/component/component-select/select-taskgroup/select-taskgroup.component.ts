import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from "@angular/core";
import { globals } from "./../../../common-globals";
import { ITypeTask } from "~/services/api/config";
import { FormControl, Validators } from "@angular/forms";
import { Config_TypeTaskService } from "~/services/api/config/config_type_task.service";
import { finalize, take } from "rxjs/operators";
@Component({
  selector: "component-select-taskgroup",
  templateUrl: "./select-taskgroup.component.html",
})
export class SelectTaskGroupComponent implements OnInit {
  constructor(private globals: globals) {}
  @Input("input") object: FormControl;
  @Input() label = "";
  @Input() disabled = false;
  @Input() isAddNull = false;
  // @Input() task_group_id: number = 0;
  @Output() e_output = new EventEmitter<ITypeTask>();
  dataList: ITypeTask[] = [];
  validator: any = {};
  ngOnInit(): void {
    this.send();
    this.validator = {
      required: this.object?.hasValidator(Validators.required) || false,
    };
  }
  // ngOnChanges(changes: SimpleChanges): void {
  //   if (changes["task_group_id"]) {
  //     this.send();
  //   }
  // }
  send = () => {
    Config_TypeTaskService.get_list$({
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
            {
              id: 0,
              code: "no_select",
              name: "no_select",
              note: "no_select",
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
