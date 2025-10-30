import { globals } from '~/common-globals';
import { ComponentAlertDialog } from '~/component/alert/alert-dialog/alert-dialog.component';
import { AlertActionService } from '~/component/alert/alert-action/alert-action.service';
import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { IStaff } from '~/services/api/hrm';
import { IProject, IStaffProject, Project_ProjectStaffService } from '~/services/api/project';
import { finalize, take } from 'rxjs/operators';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-list-staff',
  templateUrl: './list-staff.component.html',
  styleUrls: ['./list-staff.component.scss']
})
export class ListStaffComponent implements OnInit , OnChanges{

  constructor(
    private alertActionService:AlertActionService,
    private dialog:MatDialog,
    private globals: globals
  ) { }


  @Input() project:IProject = {} as IProject;

  staff_select:IStaff = {} as IStaff;

  list_staff:IStaffProject[] = [];

  loadingBtn:boolean =false;
  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['project'] && this.project.id){
      this.getList();
    }
  }

  getList():void{
    Project_ProjectStaffService.get_list$({
      lastId: this.globals.lastIdDefault,
      project_id:this.project.id
    },this.alertActionService).pipe(take(1), finalize(()=>{
    })).subscribe((res)=>{
      this.list_staff = res.data;
    })
  }

  insert():void{
    this.loadingBtn = true;
    Project_ProjectStaffService.insert$({
      project_id: this.project.id,
      staff_id:this.staff_select.id,
      type:'0'
    },this.alertActionService).pipe(take(1), finalize(()=>{
      this.loadingBtn =false;
      this.staff_select = {} as IStaff;
    })).subscribe(()=>{
      this.getList();
    })
  }
  
  onDelete(item: IStaffProject) {
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
        width: "450px",
        data: {
            message: 'alertDelete',
            action: 'delete',
            params: {
                titleMessage: item.name,
            },
            icon: 'question_mark'
        }
    });
    dialogRef.afterClosed().pipe(take(1)).subscribe(result => {
        if (result && result == true) {
            this.postDelete(item.staff_project_id);
        }
    });
}

postDelete = (id: number) => {
  Project_ProjectStaffService.delete$({id:id}, this.alertActionService).pipe(take(1), finalize(()=>{

    })).subscribe((res)=>{
      this.getList();
    })
}

}
