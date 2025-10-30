import { Component, Input, OnInit } from "@angular/core";
import { ITask, Task_TaskMasterService } from "~/services/api/task/task-master";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { MatDialog } from "@angular/material/dialog";
import { Subject, Subscription } from "rxjs";
import { globals } from "~/common-globals";
import { Router } from "@angular/router";
import { AlertActionService } from "~/component/alert";
import { TranslateService } from "@ngx-translate/core";
import { finalize, take } from "rxjs/operators";
import * as moment from "moment";
import { Output, EventEmitter } from "@angular/core";
import { PopupInsertTaskComponent } from "~/app-core/task/ui/popup-insert-task/popup-insert-task.component";
import { PopupViewTaskComponent } from "../popup-view-task/popup-view-task.component";
import { PopupStepProcessComponent } from "../popup-step-process/popup-step-process.component";
import { StatusTask } from "~/utils/constant/task.types";

@Component({
  selector: "app-item-task",
  templateUrl: "./item-task.component.html",
})
export class ItemTaskComponent implements OnInit {
  constructor(
    public router: Router,
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService
  ) {}

  @Input() cols = [];
  @Input() item: ITask;
  @Input() index: number;
  @Input() isDisable = false;
  @Input() isDelete = false;
  @Output() onReload = new EventEmitter<void>();
  showDetail = false;

  subs: Subscription = new Subscription();
  dataListSubTask: ITask[] = [];

  readonly StatusTask = StatusTask;

  $reload_step = new Subject();

  isSubTaskItem(item: ITask): boolean {
    return !!item.task_master_id;
  }

  ngOnInit(): void {}

  onProcess(item: ITask) {
    const dialogRef = this.dialog.open(PopupInsertTaskComponent, {
      width: "1100px",
      disableClose: true,
      data: {
        item: item,
        isDisable: this.isDisable,
      },
    });
    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((result) => {
        if (result == true) {
          this.getDataById();
          if (this.showDetail) this.getListSubTask();
        }
      });
  }
  onTaskStepSaved() {
    this.getDataById();
  }
  onOpenPopupView(item: ITask): void {
    const dialogRef = this.dialog.open(PopupViewTaskComponent, {
      width: "1200px",
      disableClose: true,
      data: item,
    });
  }
  onCanceltask(item: ITask): void {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDeleteTask",
        action: "reject",
        params: {
          titleMessage: "",
          name: item.name,
        },
        icon: "question_mark",
      },
    });
    this.subs.add(
      dialogRef.afterClosed().subscribe((result: any) => {
        if (!result) {
          dialogRef.close();
          return;
        }
        Task_TaskMasterService.change_cancel$(
          { id: item.id, reason: result },
          this.alertActionService
        )
          .pipe(
            take(1),
            finalize(() => {})
          )
          .subscribe(() => {
            this.getDataById();
          });
      })
    );
  }
  onOpenPopupConfirmDelete(item: ITask): void {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
      data: {
        message: "alertDeleteTask",
        action: "delete",
        params: {
          titleMessage: "",
          name: item.name,
        },
        icon: "question_mark",
      },
    });
    this.subs.add(
      dialogRef.afterClosed().subscribe((result: any) => {
        if (!result) {
          dialogRef.close();
          return;
        }
        Task_TaskMasterService.delete$({ id: item.id }, this.alertActionService)
          .pipe(
            take(1),
            finalize(() => {})
          )
          .subscribe(() => {
            this.onReload.emit();
          });
      })
    );
  }

  openSubTask(item: ITask) {
    if (this.showDetail) {
      this.showDetail = false;
      return;
    }
    this.showDetail = true;
    this.getListSubTask();
  }

  getListSubTask(): void {
    Task_TaskMasterService.get_list_for_subtask$(
      {
        idTaskMaster: this.item.id,
      },
      this.alertActionService
    )
      .pipe(
        take(1),
        finalize(() => {})
      )
      .subscribe((res) => {
        this.dataListSubTask = res.data;
      });
  }

  onOpenTaskStepDetail(item: ITask) {
    const dialogRef = this.dialog.open(PopupStepProcessComponent, {
      width: "800px",
      disableClose: true,
      data: item,
    });
    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((result) => {
        if (result == true) {
          this.$reload_step.next(true);
          this.getDataById();
        }
      });
  }
  formatDateTime(date: string, start?: string, end?: string): string {
    if (!date) return "--/--/----";
    return moment(date, start || "YYYYMMDDHHmmss").format(
      end || "DD/MM/YYYY HH:mm:ss"
    );
  }
  formatDate(date: string): string {
    if (!date) return "--/--/----";
    return moment(date, "YYYYMMDD").format("DD/MM/YYYY");
  }

  getDataById() {
    this.subs.add(
      Task_TaskMasterService.get_by_id$(
        { id: this.item.id },
        this.alertActionService
      )
        .pipe(take(1))
        .subscribe((res) => {
          this.item = res.data;
        })
    );
  }
}
