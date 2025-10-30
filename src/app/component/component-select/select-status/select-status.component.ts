import { globals } from "./../../../common-globals";
import { Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import { FormControl, Validators } from "@angular/forms";
import { id } from "date-fns/locale";
import { finalize, take } from "rxjs/operators";
import { Hrm_AbsentService } from "~/services/api/hrm/absent.service";
import { Hrm_DisciplineService } from "~/services/api/hrm/discipline.service";

@Component({
  selector: "component-select-status",
  templateUrl: "./select-status.component.html",
})
export class SelectStatusComponent implements OnInit {
  constructor(private globals: globals) {}

  dataList: any[] = [];

  @Input("input") object: FormControl;
  @Input() label = "";
  @Input() disabled = false;
  @Input() isAddNull = false;
  @Input() type: "absent" | "discipline" | "payment" = "absent";

  @Input() validator: { required?: boolean } = {};

  @Output() e_output = new EventEmitter<any>();

  ngOnInit(): void {
    if (this.type === "absent") {
      this.loadAbsentData();
    } else if (this.type === "discipline") {
      this.loadDisciplineData();
    } else if (this.type === "payment") {
      this.loadPaymentData();
    }

    this.validator = {
      required: this.object?.hasValidator(Validators.required) || false,
    };

    // this.loadData();
    //  this.validator = {
    //         required: this.object?.hasValidator(Validators.required) || false,
    //     };
  }
  private loadAbsentData(): void {
    this.dataList = [
      { status_id: "0", status_name: "Chờ duyệt" },
      { status_id: "1", status_name: "Đã duyệt" },
      { status_id: "2", status_name: "Đã từ chối" },
    ];
    if (this.isAddNull) {
      this.dataList = [...this.dataList];
    }
  }

  private loadDisciplineData(): void {
    this.dataList = [
      { status_id: "0", status_name: "Hết hiệu lực" },
      { status_id: "1", status_name: "Hiệu lực" },
    ];
    if (this.isAddNull) {
      this.dataList = [...this.dataList];
    }
  }

  private loadPaymentData(): void {
    this.dataList = [
      { status_id: "0", status_name: "Chờ duyệt" },
      { status_id: "1", status_name: "Đã thanh toán" },
      { status_id: "2", status_name: "Đã từ chối" },
    ];
    if (this.isAddNull) {
      this.dataList = [...this.dataList];
    }
  }
}
