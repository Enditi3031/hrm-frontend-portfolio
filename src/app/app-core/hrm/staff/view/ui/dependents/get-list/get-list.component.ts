import { Component, Input } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IParamGetListByStaff } from "~/services/api";
import { IDependents } from "~/services/api/hrm";
import { Hrm_Dependent_Service } from "~/services/api/hrm/dependent.service";
import { Table } from "~/utils/models/table.interface";

@Component({
  selector: "app-get-list-dependent-staff",
  templateUrl: "./get-list.component.html",
})
export class DependentStaffGetList {
  @Input() id: number;
  constructor(
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService
  ) {}
  lastIdDefault = 0;
  loading = false;
  flags = true;
  subs = new Subscription();
  sendParams: any = {};
  table: Table<
    IDependents,
    {
      lastId: number;
      keySearch: string;
      start_date: string;
      end_date: string;
      id: number;
    }
  > = {
    cols: [
      { title: "stt", field: "index", show: true, sort: false },
      {
        title: "name_dependents",
        field: "name_depentents",
        show: true,
        sort: true,
      },
      {
        title: "relation",
        field: "relation_staff",
        show: true,
        sort: true,
      },
      {
        title: "tax_deduction_name",
        field: "tax_deduction_name",
        show: true,
        sort: true,
      },
      
      // { title: "", field: "action", show: true, sort: true },
    ],
    data: [],
    total: 0,
    lastId: 9999999999,
    valueSearch: "",
  };

  ngOnInit(): void {
    this.getList({});
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
  //==========================GET LIST CONFIG BANK==========================
  getList = (sendParams: Partial<IParamGetListByStaff>) => {
    this.table.params = {
      lastId: sendParams.lastId || this.globals.lastIdDefault,
      keySearch: sendParams.keySearch ?? "",
      start_date: sendParams.start_date ?? "",
      end_date: sendParams.end_date ?? "",
      id: this.id ?? 0,
    };
    Hrm_Dependent_Service.get_by_staff$(this.table.params, this.alertActionService)
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((res) => {
        this.table.data = res.data ?? [];
        this.table.total = res.rowTotal ?? 0;
        this.table.lastId = res.lastId;
      });
  };
}
