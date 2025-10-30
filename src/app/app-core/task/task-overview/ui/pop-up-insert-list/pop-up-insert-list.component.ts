import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import * as moment from "moment";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { ComponentDynamicService } from "~/component/component-dynamic";
import { IDataSearch } from "~/component/component-search";
import { F, IFile } from "~/services/api";
import { IProcessor } from "~/services/api/config/config-processor/config-processor.type";
import { IProject } from "~/services/api/project";
import { Task_TaskMasterService } from "~/services/api/task/task-master";
import {
  IParamInsertTaskMaster,
  ITask,
} from "~/services/api/task/task-master/task.interface";
import { uploadFileService } from "~/services/upload.service";
import { FileBusiness, FilePath } from "~/utils";

@Component({
  selector: "app-pop-up-insert-list",
  templateUrl: "./pop-up-insert-list.component.html",
})
export class PopUpInsertListComponent implements OnInit {
  constructor(
    public globals: globals,
    private fbInfo: FormBuilder,
    private alertActionService: AlertActionService,
    public dialogRef: MatDialogRef<PopUpInsertListComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Partial<ITask>,
    public componentDynamicService: ComponentDynamicService
  ) {}
  private subs = new Subscription();
  fm: FormGroup;
  loading = true;
  loadingBtn = false;

  file = new uploadFileService();
  detail: Partial<ITask> = {};
  ngOnInit() {
    console.log("Data received in popup:", this.data);
    if (this.data.id) {
      this.getDataById();
    } else {
      this.fmInfoConfig({});
    }
    this.fmInfoConfig(this.data);
  }
  ngOnDestroy() {
    this.subs.unsubscribe();
  }
  fmInfoConfig(item: Partial<ITask>) {
    const config: F<IParamInsertTaskMaster> = {
      code: [item.code || ""],
      name: [item.name || "", [Validators.required]],
      project_id: [item.project_id || 0, [Validators.required]],
      tb_config_process_procedure_id: [
        item.tb_config_process_procedure_id || 0,
        [Validators.required],
      ],
      tb_type_task_id: [item.tb_type_task_id || 0, [Validators.required]],
      note: [item.note || ""],
      hrm_staff_id: [item.hrm_staff_id || 0],
      solution: [item.solution || ""],
      task_master_id: [item.task_master_id || 0],
      expected_date: [item.expected_date || ""],
      start_date: [item.start_date || moment().format("YYYYMMDD")],
    };
    this.setUpFile(item.files || []);
    this.fm = this.fbInfo.group(config);
    this.detail = item;
    this.loading = false;
    this.loadingBtn = false;
    this.fm.controls["code"].disable();
  }

  changeProject(item: IDataSearch<IProject>) {
    this.detail.project_code = item.code;
    this.detail.project_name = item.name;
  }
  changeProcessor(item: IDataSearch<IProcessor>) {
    this.detail.tb_config_processor_code = item.code;
    this.detail.tb_config_processor_name = item.name;
  }
  setUpFile(list: IFile[]): void {
    this.file._file({
      file: list,
      type: "file",
      path: FilePath.task,
      business: FileBusiness.task,
      multiple: true,
    });
  }

  getDataById() {
    this.loading = true;
    this.subs.add(
      Task_TaskMasterService.get_by_id$(
        { id: this.data.id },
        this.alertActionService
      )
        .pipe(take(1))
        .subscribe((res) => {
          console.log("Data received:", res);

          this.fmInfoConfig(res.data);
        })
    );
  }

  onProcess = () => {
    if (!this.fm.valid || this.loadingBtn) return;
    const value = this.fm.getRawValue();
    if (!this.data.id) {
      Task_TaskMasterService.insert$(value, this.alertActionService)
        .pipe(
          take(1),
          finalize(() => {
            this.loadingBtn = false;
          })
        )
        .subscribe((res) => {
          this.componentDynamicService.uploadFile({
            pk_id: res.data.id,
            product_id: value.draw_id || 0,
            file: this.file,
            onlyOne: false,
            objectId: 0,
            list_pk_id: [],
          });
          this.dialogRef.close(true);
        });
      return;
    }
    Task_TaskMasterService.update$(
      { id: this.data.id, ...value },
      this.alertActionService
    )
      .pipe(
        take(1),
        finalize(() => {
          this.loadingBtn = false;
        })
      )
      .subscribe(() => {
        this.componentDynamicService.uploadFile({
          pk_id: this.data.id,
          product_id: value.draw_id || 0,
          file: this.file,
          onlyOne: false,
          objectId: 0,
          list_pk_id: [],
        });
        this.dialogRef.close(true);
      });
  };
}
