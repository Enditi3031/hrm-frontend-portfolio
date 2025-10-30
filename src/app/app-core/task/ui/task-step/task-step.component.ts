import { StatusTask } from '~/utils/constant/task.types';
import { Component, EventEmitter, Input, OnDestroy, Output } from "@angular/core";
import {
  CdkDragDrop,
  moveItemInArray,
} from "@angular/cdk/drag-drop";
import { globals } from "~/common-globals";
import { IStepProcess } from "~/services/api/config/config-process-step/config-processor.type";
import { IDataSearch } from "~/component/component-search";
import { IStaff } from "~/services/api/hrm";
import { Task_TaskStepService } from "~/services/api/task/task-step";
import { ITask } from "~/services/api/task/task-master";
import { Router } from "@angular/router";
import { AlertActionService } from "~/component/alert";
import { MatDialog } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { Config_ProcessProcedureService } from "~/services/api/config/config-process-procedure/config-process-procedure.service";
import { IStepTask, StatusStep, StatusStepColor } from "~/services/api/task/task-step/task-step.interface";
import { Observable, Subscription } from 'rxjs';

@Component({
  selector: "app-task-step",
  templateUrl: "./task-step.component.html",
  styleUrls: ["./task-step.component.scss"],
})
export class TaskStepComponent implements OnDestroy{
  constructor(
    public router: Router,
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService
  ) {}

  @Input() item: ITask;
  @Input() reload$ = new Observable();
  @Output() onReload = new EventEmitter<void>();
  list_step: IStepTask[] = [];
  loadingBtn: boolean = false;
  deletes: number[] = [];

  readonly StatusStepColor = StatusStepColor;
  readonly StatusStep = StatusStep;
  readonly StatusTask = StatusTask;

  subs = new Subscription();

  ngOnInit(): void {
    if (this.item) {
      this.loadStep();
    }

    this.subs.add(
      this.reload$.subscribe(()=>{
        this.loadStep();
      })
    )
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  loadStep() {
    Task_TaskStepService.get_list$(
      {
        last_id: this.globals.lastIdDefault,
        task_id: this.item.id,
      },
      this.alertActionService
    )
      .pipe(
        take(1),
        finalize(() => {})
      )
      .subscribe((res) => {
        this.list_step = res.data;
        if (res.data.length || !this.item.tb_config_process_procedure_id)
          return;
        this.getListProcessor(this.item.tb_config_process_procedure_id);
      });
  }
  getListProcessor(id: number): void {
    Config_ProcessProcedureService.get_list$(
      { processor_id: id },
      this.alertActionService
    )
      .pipe(
        take(1),
        finalize(() => {})
      )
      .subscribe((res) => {
        this.list_step = res.data as IStepTask[];
      });
  }
  onChangeStep(item: IDataSearch<IStepProcess>): void {
    if (!item.value) return;
    this.list_step.push(item.item as IStepTask);
  }

  onChangeStaff(event: IDataSearch<IStaff>, index: number): void {
    this.list_step[index].staff_id = event.value;
    this.list_step[index].staff_code = event.code;
    this.list_step[index].staff_name = event.name;
  }

  drop(event: CdkDragDrop<string[]>) {
    moveItemInArray(this.list_step, event.previousIndex, event.currentIndex);
  }

  trackByFn(index: number, item: string): string {
    return item;
  }

  onAddNewTask() {
    // this.items.push({
    //   id: 0,
    //   process_step_id: 0,
    //   task_id: 0,
    //   task_step: "",
    //   admin_name: "",
    //   create_time: moment().format("YYYY-MM-DD HH:mm:ss"),
    //   update_userid: 0,
    //   update_time: moment().format("YYYY-MM-DD HH:mm:ss"),
    //   tb_config_process_step_code: "",
    //   tb_config_process_step_name: "",
    //   task_master_code: "",
    //   task_master_name: "",
    //   nameTask: "",
    //   nameUser: "",
    //   status: 3,
    //   isNew: true,
    // } as ITaskProcess);
  }

  onDelete(index: number): void {
    if (this.list_step[index].task_step_id)
      this.deletes.push(this.list_step[index].task_step_id);
    this.list_step = this.list_step.filter((item, i) => index != i);
  }

  onSave(): void {
    this.loadingBtn = false;

    Task_TaskStepService.process$(
      {
        list: this.list_step.map((item) => ({
          staff_id: item.staff_id || 0,
          step_id: item.id,
          task_step_id: item.task_step_id || 0,
        })),
        task_id: this.item.id,
        deletes: this.deletes,
        type: this.list_step.some((item)=>item.status==StatusStep.DEV || item.status==StatusStep.DONE)?'0':'1',
      },
      this.alertActionService
    )
      .pipe(
        take(1),
        finalize(() => {
          this.loadingBtn = false;
        })
      )
      .subscribe(
        () => {
          this.onReload.emit();
          this.loadStep();
        },
        (error) => {
          this.alertActionService.error("Cập nhật thất bại: " + error.message);
        }
      );
  }

 
}
