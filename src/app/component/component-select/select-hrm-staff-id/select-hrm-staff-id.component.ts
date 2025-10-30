import { globals } from "./../../../common-globals";
import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { FormControl, Validators } from "@angular/forms";
import { finalize, take } from "rxjs/operators";
import { Hrm_StaffService } from "~/services/api/hrm";

@Component({
  selector: "component-select-hrm-staff-id",
  templateUrl: "./select-hrm-staff-id.component.html",
})
export class SelectHrmStaffIdComponent implements OnInit {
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
  private loadData(): void {
    this.dataList = [
      { id: 1, name: "Staff 1" },
      { id: 2, name: "Staff 2" },
      { id: 3, name: "Staff 3" },
    ];
    if (this.isAddNull) {
      this.dataList = [{ id: 0, name: "Không chọn" }, ...this.dataList];
    }
  }
  send = () => {
          Hrm_StaffService.get_list$({
              lastId: this.globals.lastIdDefault,
              keySearch: "",
              start_date:"",
              end_date:""
          }).pipe(take(1), finalize(() => {
  
          })).subscribe((res) => {
              this.dataList = res.data;
              if (this.isAddNull) {
                  this.dataList = [ ...this.dataList]
              }
              if (!this.dataList.length) return;
  
              if (this.object.value) {
                  const select = this.dataList.find((item) => {
                      return item.id == this.object.value
                  });
                  this.e_output.emit(select);
              }
          })
      };
}
