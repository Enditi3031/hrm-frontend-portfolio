import { Subscription } from "rxjs";
import {
  Component,
  OnDestroy,
  OnInit,
  Output,
  EventEmitter,
  Input,
} from "@angular/core";
import { Router } from "@angular/router";
import { MatDialog } from "@angular/material/dialog";
import { globals } from "~/common-globals";
import { keys, title, } from "../config-screen.enum";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ProcessComponent } from "../process/process.component";
import { finalize, take } from "rxjs/operators";
import { IGetListScreen } from "~/services/api/permission/screen/screen.key.interface";
import { ConfigScreenAPIDialogComponent } from "../ui/config-screen-api-dialog/config-screen-api-dialog.component";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { ScreenApiService } from "~/services/api/permission/screen/screen.service";

@Component({
  selector: "app-config-screen-permission",
  templateUrl: "./main.component.html",
  styleUrls: ["./main.component.scss"],
})
export class ConfigScreenPermissionComponent implements OnInit, OnDestroy {
  public dataList: any = [];
  public loading = true;
  public flags = true;
  
  readonly keys = keys;
  readonly title: any = title;
  @Output() filter = new EventEmitter<number>();
  @Input() type = 0;
  onProcess(item: any = {}) {
    const dialogRef = this.dialog.open(ProcessComponent, {
      width: "820px",
      disableClose: true,
      data: {
        id: item.id || 0,
        data: item,
      },
    });
    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((result) => {
        if (result == true) {
        }
      });
  }
  onConfigApi(item: any = {}) {
    const dialogRef = this.dialog.open(ConfigScreenAPIDialogComponent, {
      width: "1220px",
      disableClose: true,
      data: {
        id: item.id || 0,
        data: item,
      },
    });
    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((result) => {
        if (result == true) {
        }
      });
  }

  constructor(
    public router: Router,
    public globals: globals,
    public dialog: MatDialog,
    private servicerAlert: AlertActionService
  ) { }

  private subs = new Subscription();

  ngOnInit(): void { }
  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  public check = 0;
  onCheckItem(id: number) {
    console.log(id);
    this.check = +id;
    this.filter.emit(+id);
  }
  onEditItem(data: IGetListScreen) {
    console.log("onEditItem", data);
    this.onProcess(data);
  } 
  onDelete(data:IGetListScreen){
    console.log("onDelete", data);
    const dialogRef = this.dialog.open(ComponentAlertDialog, {
          data: {
            message: 'alertDelete',
            action: 'delete',
            params: {
              titleMessage: '',
              name: data.name_module,
            },
            icon: 'question_mark',
          },
        });
        this.subs.add(
          dialogRef.afterClosed().subscribe((result: any) => {
            if (!result) {
              dialogRef.close();
              return;
            }
            ScreenApiService.delete$({ id: data.id }, this.servicerAlert)
              .pipe(
                take(1),
                finalize(() => {})
              )
              .subscribe(() => {
                //this.getList({});
              });
          })
        );
  } 
}
