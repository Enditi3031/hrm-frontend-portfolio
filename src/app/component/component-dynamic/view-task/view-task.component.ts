import { animate, style, transition, trigger } from '@angular/animations';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import * as moment from 'moment';
import { take } from 'rxjs/operators';
import { AlertActionService } from '~/component/alert';
import { IParamInsertTaskComment, ITaskComment, Task_TaskCommentService } from '~/services/api/task/task-comment';
import { ITask, Task_TaskMasterService } from '~/services/api/task/task-master';
import { ColorStatusTask } from '~/utils/constant/task.types';

@Component({
  selector: 'app-view-task',
  templateUrl: './view-task.component.html',
  styleUrls: ['./view-task.component.scss'],
  animations: [
    trigger('notify', [
        transition('void => *', [
            style({ transform: 'translateX(100%)', opacity: '0' }),
            animate(200, style({ transform: 'translateX(0%)', opacity: '1' })),
        ])
    ])
]

})
export class ViewTaskComponent implements OnInit {

  constructor(
    public dialog: MatDialog,
    private alertActionService: AlertActionService,
) { }

@Input() id :number =0;
@Output() e_close = new EventEmitter<boolean>();
dataComment: ITaskComment[] = [];
dataLoad: ITask;
newComment: string = "";
loading = true;

readonly ColorStatusTask = ColorStatusTask;

ngOnInit(): void {
   this.getDataById();
}

ngOnDestroy(): void {
}

getDataById() {
  Task_TaskMasterService.get_by_id$(
    { id: this.id },
    this.alertActionService
  )
    .pipe(take(1))
    .subscribe((res) => {
      this.dataLoad = res.data;
      this.loading = false;
    })
  this.loadComment();
}

loadComment() {
  Task_TaskCommentService.get_list$(
    { lastId: this.id, keySearch: "" },
    this.alertActionService
  )
    .pipe(take(1))
    .subscribe((res) => {
      this.dataComment = res.data;
    })
}

addComment() {
  if (!this.newComment.trim()) return;
  const comment: IParamInsertTaskComment = {
    task_id: this.id,
    content: this.newComment,
  };
  Task_TaskCommentService.insert$(comment, this.alertActionService)
      .pipe(take(1))
      .subscribe((res) => {
        this.loadComment();
        this.loading = false;
        this.newComment = "";
      })
}
formatDate(date: string): string {
  if (!date) return "--/--/----";
  return moment(date, "YYYYMMDD").format("DD/MM/YYYY");
}

}