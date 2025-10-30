import {
  Component,
  ElementRef,
  Inject,
  Input,
  OnInit,
  ViewChild,
} from "@angular/core";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import * as moment from "moment";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { AlertActionService } from "~/component/alert";
import { ComponentDynamicService } from "~/component/component-dynamic";
import { IFile } from "~/services/api";
import { Task_TaskCommentService } from "~/services/api/task/task-comment";
import {
  IParamInsertTaskComment,
  ITaskComment,
} from "~/services/api/task/task-comment/task-comment.interface";
import { ITask, Task_TaskMasterService } from "~/services/api/task/task-master";
import {
  IStepTask,
  StatusStepColor,
  Task_TaskStepService,
} from "~/services/api/task/task-step";
import { ColorStatusTask } from "~/utils/constant/task.types";
import { ImageErrorHandlerUtils } from "~/utils/image-handle/image-err";
import { globals } from "~/common-globals";
import {
  IHistoryTask,
  Task_TaskHistoryService,
} from "~/services/api/task/task-history";

@Component({
  selector: "app-popup-view-task",
  templateUrl: "./popup-view-task.component.html",
})
export class PopupViewTaskComponent implements OnInit {
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: ITask,
    public dialogRef: MatDialogRef<PopupViewTaskComponent>,
    private alertActionService: AlertActionService,
    private componentDynamicService: ComponentDynamicService,
    private globals: globals
  ) {}

  dataLoad: ITask;
  dataComment: ITaskComment[] = [];
  newComment: string = "";
  loading = false;
  listStep: IStepTask[] = [];
  listHistory: IHistoryTask[] = [];

  @ViewChild("commentBox") commentBox!: ElementRef;

  private subs = new Subscription();
  readonly ColorStatusTask = ColorStatusTask;
  readonly StatusStepColor = StatusStepColor;

  ngOnInit(): void {
    this.getDataById();
    this.loadStep();
    this.loadHistory();
  }

  loadStep() {
    Task_TaskStepService.get_list$(
      {
        last_id: this.globals.lastIdDefault,
        task_id: this.data.id,
      },
      this.alertActionService
    )
      .pipe(
        take(1),
        finalize(() => {})
      )
      .subscribe((res) => {
        this.listStep = res.data;
      });
  }

  loadHistory() {
    Task_TaskHistoryService.get_list$(
      {
        last_id: this.globals.lastIdDefault,
        key_search: "",
        task_id: this.data.id,
      },
      this.alertActionService
    )
      .pipe(
        take(1),
        finalize(() => {})
      )
      .subscribe((res) => {
        this.listHistory = res.data;
      });
  }
  errorEventLoadImageError(event: any, file: IFile) {
    ImageErrorHandlerUtils.onLoadImageError(event, file);
  }

  clickEventOpenFile(file: IFile): void {
    console.log("File clicked:", file);
    if (!file.file_path) return;
    this.componentDynamicService.seenFile(file);
  }

  getDataById() {
    this.subs.add(
      Task_TaskMasterService.get_by_id$(
        { id: this.data.id },
        this.alertActionService
      )
        .pipe(take(1))
        .subscribe((res) => {
          this.loading = false;
          this.dataLoad = res.data;
          console.log("Data received:", res);
        })
    );
    this.loadComment();
  }

  loadComment() {
    this.subs.add(
      Task_TaskCommentService.get_list$(
        { lastId: this.data.id, keySearch: "" },
        this.alertActionService
      )
        .pipe(take(1))
        .subscribe((res) => {
          this.dataComment = res.data;
          console.log("Data received:", res);
        })
    );
  }

  addComment() {
    if (!this.newComment.trim()) return;
    const comment: IParamInsertTaskComment = {
      task_id: this.data.id,
      content: this.newComment,
    };
    this.subs.add(
      Task_TaskCommentService.insert$(comment, this.alertActionService)
        .pipe(take(1))
        .subscribe((res) => {
          this.loadComment();
          this.loading = false;
          this.newComment = "";
          this.commentBox.nativeElement.textContent = "";
        })
    );
  }

  formatDate(date: string): string {
    if (!date) return "--/--/----";
    return moment(date, "YYYYMMDD").format("DD/MM/YYYY");
  }
  formatDateTime(date: string): string {
    if (!date) return "--/--/---- --:--";
    return moment(date, "YYYYMMDDHHmmss").format("HH:mm MM/DD/YYYY");
  }
}
