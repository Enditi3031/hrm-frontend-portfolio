import { Component, OnInit } from "@angular/core";
import { distinctUntilChanged, finalize, take } from "rxjs/operators";
import { Router } from "@angular/router";
import { globals } from "~/common-globals";
import { MatDialog } from "@angular/material/dialog";
import { AlertActionService } from "~/component/alert";
import { TranslateService } from "@ngx-translate/core";
import { ITask, Task_TaskMasterService } from "~/services/api/task/task-master";
import * as moment from "moment";
import { ColsTable, Table } from "~/utils/models/table.interface";
import { Subscription } from "rxjs";
import { FormControl } from "@angular/forms";
import { FormUtils } from "~/utils/data-application/form.utils";
import { ColorStatusTask, StatusTaskSelect } from "~/utils/constant/task.types";
import { PopupInsertTaskComponent } from "../../ui/popup-insert-task/popup-insert-task.component";
import { IDepartment } from "~/services/api/hrm";
import { IProject } from "~/services/api/project";

@Component({
  selector: "app-task-list",
  templateUrl: "./task-list.component.html",
})
export class TaskListComponent implements OnInit {
  subs: Subscription = new Subscription();
  constructor(
    public router: Router,
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService,
    private translate: TranslateService
  ) {}
  loading = true;
  dataList: ITask[] = [];

  cols: Partial<ColsTable<ITask>>[] = [
    {
      title: "stt",
      field: "index",
      show: true,
      sort: false,
    },
    {
      title: "Code",
      field: "code",
      show: true,
      sort: true,
    },
    {
      title: "title",
      field: "name",
      show: true,
      sort: true,
    },
    {
      title: "project_name",
      field: "project_name",
      show: true,
      sort: true,
    },
    {
      title: "type",
      field: "type_task_name",
      show: true,
      sort: true,
    },
    {
      title: "status",
      field: "status_content",
      show: true,
      sort: true,
      type: "status",
      status_key: "status",
      status_color: ColorStatusTask,
    },
    {
      title: "Bước thực hiện",
      field: "tb_config_process_step_name",
      show: true,
      sort: true,
    },
    {
      title: "Người thực hiện",
      field: "admin_account_staff_name",
      show: true,
      sort: true,
    },
    {
      title: "content",
      field: "note",
      show: false,
      sort: true,
    },
    {
      title: "create_time",
      field: "create_time",
      type: "datetime",
      show: true,
      sort: true,
    },
    // {
    //   title: "update_time",
    //   field: "update_time",
    //   type: "datetime",
    //   show: true,
    //   sort: true,
    // },
    {
      title: "start_date",
      field: "start_date",
      type: "date",
      show: true,
      sort: true,
    },
    {
      title: "expected_date",
      field: "expected_date",
      type: "date",
      show: true,
      sort: true,
    },
    {
      title: "staff_name",
      field: "admin_account_staff_name",
      show: false,
      sort: true,
    },
    {
      title: "solution",
      field: "solution",
      show: false,
      sort: true,
    },
    {
      title: "action",
      field: "action",
      type: "action",
      show: true,
      sort: true,
    },
  ];

  search = new FormControl("");
  status = new FormControl([]);
  department_id = new FormControl(0);
  project_id = new FormControl(0);
  date_start = new FormControl(
    moment().subtract(6, "months").format("YYYYMMDD")
  );
  date_end = new FormControl(moment().format("YYYYMMDD"));

  readonly list_status = StatusTaskSelect;

  department:IDepartment = {} as IDepartment;
  project:IProject = {} as IProject;

  total_table:number = 0;
  loadMore:boolean =false;

  ngOnInit(): void {
    this.getList();
    this.subs.add(
      FormUtils.mergeValueChanges([
        this.search,
        this.status,
        this.date_start,
        this.date_end,
        this.department_id,
        this.project_id
      ])
        .pipe(distinctUntilChanged())
        .subscribe(() => {
          this.getList();
        })
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }


  onProcess(item: ITask) {
    const dialogRef = this.dialog.open(PopupInsertTaskComponent, {
      width: "1100px",
      disableClose: true,
      data: {
        item:item,
      },
    });
    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((result) => {
        if (result == true) {
          this.getList();
        }
      });
  }

  getList = () => {
    Task_TaskMasterService.task_lead$(
      {
        lastId: this.globals.lastIdDefault,
        status: this.status.value,
        start_date: this.date_start.value,
        end_date: this.date_end.value,
        key_search: this.search.value,
        department_id: this.department_id.value,
        project_id:this.project_id.value,
      },
      this.alertActionService
    )
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((res) => {
        this.dataList = res.data;
        this.total_table = res.rowTotal;
      });
  };


  trackByFn(index: number, item: ITask): number {
    return item.id || index;
  }


  getMoreListMessage():void{
    if(this.loadMore || !this.dataList.length || this.total_table<=this.dataList.length) return;
    this.loadMore = true;
    Task_TaskMasterService.task_lead$(
      {
        lastId: this.dataList[this.dataList.length-1].id,
        status: this.status.value,
        start_date: this.date_start.value,
        end_date: this.date_end.value,
        key_search: this.search.value,
        department_id: this.department_id.value,
        project_id:this.project_id.value,
      },
      this.alertActionService
    )
      .pipe(
        take(1),
        finalize(() => {
          this.loadMore = false;
        })
      )
      .subscribe((res) => {
        this.dataList = [...this.dataList,...res.data];
      });
    
  }

}
