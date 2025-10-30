import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
} from "@angular/core";
import { FormControl, Validators } from "@angular/forms";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { IAbsent, IInsurance } from "~/services/api/config";
import { Config_AbsentService } from "~/services/api/config/config_absent.service";
import { Config_InsuranceService } from "~/services/api/config/config_insurance.service";

@Component({
  selector: "app-select-insurance",
  templateUrl: "./select-config-insurance.component.html",
})
export class SelectInsuranceComponent {
  constructor(private globals: globals) {}
  @Input("input") object: FormControl;
  @Input() label = "";
  @Input() disabled = false;
  @Input() isAddNull = false;
  @Output() e_output = new EventEmitter<IInsurance>();
  public dataList: IInsurance[] = [];
  validator: any = {};

  ngOnInit(): void {
    this.send();
    this.validator = {
      required: this.object?.hasValidator(Validators.required) || false,
    };
  }

  ngOnChanges(changes: SimpleChanges): void {}

  send = () => {
    Config_InsuranceService.get_list$({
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
          this.e_output.emit(select);
        }
      });
  };
}
