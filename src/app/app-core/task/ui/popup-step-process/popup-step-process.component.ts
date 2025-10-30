import { Component, Inject, Input, OnInit } from "@angular/core";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { Router } from "@angular/router";
import { AlertActionService } from "~/component/alert";
import { IDataSearch } from "~/component/component-search";
import { IStaff } from "~/services/api/hrm";
import {
  IParamChangeNextStep,
  IStepTask,
  StatusStep,
  StatusStepColor,
  Task_TaskStepService,
} from "~/services/api/task/task-step";
import { ITask, Task_TaskMasterService } from "~/services/api/task/task-master";
import { globals } from "~/common-globals";
import { finalize, take } from "rxjs/operators";
import { Config_ProcessStepService } from "~/services/api/config/config-process-step/config-processor.service";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { F } from "~/services/api";
import { log } from "console";
import { StatusTask } from "~/utils/constant/task.types";
import { Config_ProcessProcedureService } from "~/services/api/config/config-process-procedure/config-process-procedure.service";
@Component({
  selector: "app-popup-step-process",
  templateUrl: "./popup-step-process.component.html",
})
export class PopupStepProcessComponent implements OnInit {
  constructor(
    public router: Router,
    public globals: globals,
    private fbInfo: FormBuilder,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: ITask,
    public dialogRef: MatDialogRef<PopupStepProcessComponent>
  ) {}
  @Input() checked = false;
  fm: FormGroup;
  itemCurrent: IStepTask;
  itemNext: IStepTask;
  list_step: IStepTask[] = [];
  readonly StatusTask = StatusTask;
  finish = new FormControl(false);
  readonly StatusStepColor = StatusStepColor;

  ngOnInit(): void {
    if (this.data) {
      this.loadStep(this.data);
    }
    this.fmInfoConfig();
  }
  fmInfoConfig() {
    const config: F<IParamChangeNextStep> = {
      id: [this.data.id || 0],
      solution: [""],
      hrm_staff_id: [0],
      process_step_id: [0],
    };
    this.fm = this.fbInfo.group(config);

    console.log("Form initialized with config:", this.fm);
  }

  ganTam() {
    this.itemCurrent = this.list_step.find((v, index) => {
      if (v.status === StatusStep.DEV && this.list_step[index + 1]) {
        this.selectStepNext(this.list_step[index + 1]);
      } else if (!this.list_step[index + 1]) {
        this.checked = true;
      }
      return v.status == StatusStep.DEV;
    });
  }

  selectStepNext(item: IStepTask) {
    this.itemNext = item;
    this.fm.controls.process_step_id.setValue(item.task_step_id);
    this.fm.controls.hrm_staff_id.setValue(item.staff_id || 0);
  }
  loadStep(item: ITask) {
    Task_TaskStepService.get_list$(
      {
        last_id: this.globals.lastIdDefault,
        task_id: item.id,
      },
      this.alertActionService
    )
      .pipe(
        take(1),
        finalize(() => {})
      )
      .subscribe((res) => {
        this.list_step = res.data;
        if (res.data.length || !this.data.tb_config_process_procedure_id) {
          this.ganTam();
          return;
        }
      });
  }

  onProcess(status: StatusTask) {
    if (!this.fm.valid) return;
    const value = this.fm.getRawValue();
    value.status_task = status;
    Task_TaskMasterService.change_next_step$(value, this.alertActionService)
      .pipe(
        take(1),
        finalize(() => {})
      )
      .subscribe((res) => {
        this.dialogRef.close(true);
      });
  }
  onChangeNextStep(item: IStepTask) {
    this.itemNext = item;
  }
  onChangeStaff(event: IDataSearch<IStaff>): void {
    this.itemNext.staff_id = event.value;
    this.itemNext.staff_code = event.code;
    this.itemNext.staff_name = event.name;
  }
}
