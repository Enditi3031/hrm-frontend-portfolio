import { Component, Inject, Input, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import * as moment from "moment";
import { Subscription } from "rxjs";
import { debounceTime, finalize, take } from "rxjs/operators";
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
import { ck_editor, FileBusiness, FilePath } from "~/utils";
import { FormUtils } from "~/utils/data-application/form.utils";

@Component({
  selector: "app-popup-insert-task",
  templateUrl: "./popup-insert-task.component.html",
})
export class PopupInsertTaskComponent implements OnInit {

  constructor(
    public globals: globals,
    private fbInfo: FormBuilder,
    private alertActionService: AlertActionService,
    public dialogRef: MatDialogRef<PopupInsertTaskComponent>,
    @Inject(MAT_DIALOG_DATA) public data:{
      item:ITask,
      isDisable:boolean
    },
    public componentDynamicService: ComponentDynamicService
  ) {}

  private subs = new Subscription();

  fm: FormGroup;
  loading = true;
  loadingBtn = false;

  file = new uploadFileService();
  detail: Partial<ITask> = {};

  readonly ck_editor = ck_editor;

  list_task_similar: ITask[] = [];

  ngOnInit() {
    if (this.data.item?.id) {
      this.getDataById();
    } else {
      this.fmInfoConfig(this.data.item);
    }
  }

  ngOnDestroy() {
    this.subs.unsubscribe();
  }

  fmInfoConfig(item: Partial<ITask>) {
    const config: F<IParamInsertTaskMaster> = {
      code: [item.code || ""],
      name: [item.name || "", [Validators.required]],
      project_id: [
        item.project_id || 0,
        [Validators.required, Validators.min(1)],
      ],
      tb_config_process_procedure_id: [
        item.tb_config_process_procedure_id || 0,
      ],
      tb_type_task_id: [item.tb_type_task_id || 0, [Validators.required]],
      note: [item.note || ""],
      hrm_staff_id: [item.hrm_staff_id || 0],
      solution: [item.solution || ""],
      task_master_id: [item.task_master_id || 0],
      expected_date: [item.expected_date || ""],
      start_date: [item.start_date || moment().format("YYYYMMDD")],
      id:[item.id || 0]
    };
    this.setUpFile(item.files || []);
    this.fm = this.fbInfo.group(config);
    this.detail = item;
    // if (!item.hrm_staff_id) {
    //   this.detail.admin_account_staff_code = this.globals.info.employee_code;
    //   this.detail.admin_account_staff_name = this.globals.info.employee_name;
    // }
    this.loading = false;
    this.loadingBtn = false;

    this.subs.add(
      this.fm.controls.name.valueChanges
        .pipe(debounceTime(500))
        .subscribe(() => {
          this.getListTaskSimilar();
        })
    );
  }

  viewTask(item: ITask): void {
    this.componentDynamicService.viewTask({ id: item.id });
  }

  changeProject(item: IDataSearch<IProject>) {
    this.detail.project_code = item.code;
    this.detail.project_name = item.name;

    if(!this.data.item?.id){
      this.detail.admin_account_staff_code = item.item.leader_code;
      this.detail.admin_account_staff_name =item.item.leader_name;
      this.fm.controls.hrm_staff_id.setValue(item.item.leader_id || 0)
    
    }
  }
  changeProcessor(item: IDataSearch<IProcessor>) {
    this.detail.tb_config_processor_code = item.code;
    this.detail.tb_config_processor_name = item.name;
  }
  changeStaff(item: IDataSearch<ITask>) {
    this.detail.admin_account_staff_code = item.code;
    this.detail.admin_account_staff_name = item.name;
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
        { id: this.data.item.id },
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
    console.log('dsd', this.fm.getRawValue());
    
    if (!this.fm.valid || this.loadingBtn) return;
    const value = this.fm.getRawValue();
    if (!this.data.item?.id) {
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
      value,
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
          pk_id: this.data.item.id,
          product_id: value.draw_id || 0,
          file: this.file,
          onlyOne: false,
          objectId: 0,
          list_pk_id: [],
        });
        this.dialogRef.close(true);
      });
  };

  getListTaskSimilar = () => {
    if (!this.fm.controls.name.value || !this.fm.controls.project_id.value)
      return;
    Task_TaskMasterService.get_list$(
      {
        lastId: this.globals.lastIdDefault,
        status: [],
        start_date: moment().subtract(2, "years").format("YYYYMMDD"),
        end_date: moment().format("YYYYMMDD"),
        key_search: this.fm.controls.name.value,
        department_id: 0,
        project_id: this.fm.controls.project_id.value,
      },
      this.alertActionService
    )
      .pipe(
        take(1),
        finalize(() => {})
      )
      .subscribe((res) => {
        this.list_task_similar = res.data;
      });
  };
}
