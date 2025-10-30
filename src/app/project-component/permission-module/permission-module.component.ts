import {
  Component,
  EventEmitter,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  Input,
} from "@angular/core";
import { Subscription } from "rxjs";
import { finalize, take, debounceTime } from "rxjs/operators";
import { keys } from "./permission-module.enum";
import { IGetListByGroupAndScreen } from "~/services/api/permission/group-screen/group-screen.key.interface";
import { UserGroupPermissionService } from "~/services/api/permission/group-user/group-user.service";
import { IParamProcessUserGroup } from "~/services/api/permission/group-user/group-user.params.interface";
import { AlertActionService } from "~/component/alert";
import { MatDialog } from "@angular/material/dialog";
import { ComponentLoadingDialog } from "~/component/alert/loading-dialog/alert-message.component";
@Component({
  selector: "component-permission-module",
  templateUrl: "./permission-module.component.html",
  styleUrls: ["./permission-module.component.scss"],
})
export class PermissionComponent implements OnInit, OnChanges {
  @Output("click_checkbox") click_checkbox = new EventEmitter<any>();
  public panelOpenState = false;
  checked = true;
  @Input("data") data: IGetListByGroupAndScreen = null;
  @Input("accountID") accountID: number = 0;
  public arrStatus = [
    "packing",
    "packaged",
    "delivering",
    "delivered",
    "default",
  ];

  validator: any = {};

  readonly keys: any = keys;

  constructor(
    private servicerAlert: AlertActionService,
    public dialog: MatDialog
  ) {}
  permissions: any[];
  ngOnInit(): void {
    console.log("data", this.data);
    const actions = ["view", "insert", "update", "delete", "import", "export"];
    const newData = this.data["arr_screen_pms"]?.map((screenPermission) => {
      const filteredAction = actions.reduce((acc, action) => {
        if (screenPermission[action] === "1") {
          acc.push(action);
        }
        return acc;
      }, []);
      return {
        ...screenPermission,
        authorized: filteredAction,
      };
    });
    this.permissions = newData;
    // console.log(newData);
  }

  ngOnChanges(changes: SimpleChanges): void {}
  processFlag = false;
  onOpenLoading() {
    this.processFlag = true;
    this.dialog.open(ComponentLoadingDialog, {});
  }
  onCloseLoading() {
    this.dialog.closeAll();
    this.processFlag = false;
  }
  onPermissionsChanged() {
    if (this.processFlag) return;
    this.onOpenLoading();
    this.processFlag = true;
    const params: IParamProcessUserGroup = {
      group_id: this.data.id,
      user_id: this.accountID,
      status: this.data.status == "0" ? "1" : "0",
    };
    UserGroupPermissionService.process$(params, this.servicerAlert)
      .pipe(
        take(1),
        finalize(() => {
          this.processFlag = false;
          this.onCloseLoading();
        })
      )
      .subscribe((res) => {
        this.click_checkbox.emit(this.data);
      });
  }
}
