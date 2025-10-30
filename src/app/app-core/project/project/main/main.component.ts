import { Subscription } from 'rxjs';
import { Component, OnDestroy, OnInit, Output, EventEmitter } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { MatDialog } from "@angular/material/dialog";
import { debounceTime, finalize, take } from 'rxjs/operators';
import { AlertActionService } from '~/component/alert/alert-action/alert-action.service';
import { ComponentAlertDialog } from '~/component/alert/alert-dialog/alert-dialog.component';
import { globals } from "~/common-globals";
import { Table } from '~/utils/models/table.interface';
import { IParamGetList } from '~/services/api';
import { IProject, Project_ProjectService } from '~/services/api/project';
import { PopupProcessProjectComponent } from '../ui/popup-process-project/popup-process-project.component';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss']
})
export class MainComponent implements OnInit {
  constructor(
    public router: Router,
    public globals: globals,
    public dialog: MatDialog,
    private alertActionService: AlertActionService,
    private activatedRoute: ActivatedRoute
) { }

public loading = true;

@Output() filter = new EventEmitter<number>();
table: Table<IProject, IParamGetList> = {
    cols: [
        { title: "stt", field: "index", show: true, sort: false },
        { title: "code", field: 'code', show: true, sort: true },
        { title: "name", field: 'name', show: true, sort: true },
        { title: "stage", field: 'stage_name', show: true, sort: true },
        { title: "PM", field: 'leader_name', show: true, sort: true },
        // { title: "status_content", field: 'status_content', show: true, sort: true },
        { title: "note", field: 'note', show: true, sort: true },
        { title: "customer", field: 'customer_name', show: true, sort: true },
        // { title: "type_content", field: 'type_content', show: true, sort: true },
        { title: "action", field: "action", show: true, sort: false },
    ],
    data: <any>[],
    lastId: 999999999999999,
    total: 0,
    valueSearch: "",
};

create_userid: number;
create_time: string;
update_userid: number;
update_time: string;
isGetMore:boolean =false;


project_select:IProject = null;


private subs = new Subscription();
ngOnInit(): void {
    this.table.data = [];
    this.table.total = 0;
    this.subs.add(
        this.activatedRoute.url.pipe(debounceTime(500)).subscribe((params: any) => {
            this.getList({});
        }));
}

ngOnDestroy(): void {
    this.subs.unsubscribe();
}

/* =========================== GET LIST =========================== */

getList = (sendParams: Partial<IParamGetList>) => {
    this.table.params = {
        lastId: sendParams.lastId || 9999999999999,
        keySearch: sendParams.keySearch,
    }
    Project_ProjectService.get_list$(this.table.params, this.alertActionService).pipe(take(1), finalize(()=>{
        this.loading = false;
    })).subscribe((res)=>{
        this.table.data =res.data;
        this.table.total =res.rowTotal;
        this.table.lastId = res.lastId;
        if(!this.project_select && res.data[0]){
            this.project_select =res.data[0]
        }
    })
}

getListMore = () => {
    this.isGetMore = true;
    this.table.params = {
        lastId: this.table.lastId,
        keySearch: this.table.params.keySearch,
    }
    Project_ProjectService.get_list$(this.table.params, this.alertActionService).pipe(take(1), finalize(()=>{
        this.isGetMore = false;
    })).subscribe((res)=>{
        this.table.data = [...this.table.data,...res.data];
        this.table.lastId = res.lastId;
    })
}
/* =========================== DELETE =========================== */

onDelete(item: IProject) {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
        width: "450px",
        data: {
            message: 'alertDelete',
            action: 'delete',
            params: {
                titleMessage: 'worktimeTarget',
            },
            icon: 'question_mark'
        }
    });
    dialogRef.afterClosed().pipe(take(1)).subscribe(result => {
        if (result && result == true) {
            this.postDelete(item.id);
        }
    });
}

postDelete = (id: number) => {
    Project_ProjectService.delete$({id:id}, this.alertActionService).pipe(take(1), finalize(()=>{
        this.loading = false;
    })).subscribe(()=>{
        this.getList({});
    })
}


/* =========================== UPDATE =========================== */

onProcess(item:Partial<IProject>) {
    const dialogRef = this.dialog.open(PopupProcessProjectComponent, {
        width: "400px",
        disableClose: true,
        data: item,
    });
    dialogRef.afterClosed().pipe(take(1)).subscribe(result => {
        if (result == true) {
            this.getList({});
        }
    });
}
}