import {
  Component,
  HostListener,
  Inject,
  OnDestroy,
  OnInit,
  ViewChild,
} from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { MatSelectionList } from "@angular/material/list";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IParamGetListByGroup } from "~/services/api";
import { Admin_AccountService } from "~/services/api/admin/account.service";
import { Hrm_StaffService } from "~/services/api/hrm";
import { IParamInsertUserGroup } from "~/services/api/permission/group-user/group-user.params.interface";
import { UserGroupPermissionService } from "~/services/api/permission/group-user/group-user.service";
import { ComponentButtonModule } from "~/component/button";
@Component({
  selector: "app-choose-process.component",
  templateUrl: "./process.component.html",
  styleUrls: ["./process.component.scss"],
})
export class ProcessComponent implements OnInit, OnDestroy {
  @ViewChild("shoes") shoesList: MatSelectionList;
  @HostListener("document:keydown", ["$event"])
  handleKeyboardEvent(event: KeyboardEvent) {
    console.log("Key pressed:", event.key);
    if (event.key === "Enter") {
      this.insert();
    } else if (event.key === "Escape") {
      this.dialogRef.close(false);
    }
    // Xử lý logic tại đây
  }
  private connect: Subscription;
  public fm: FormGroup;
  public id: any = 0;
  public loading: boolean = true; //Kiểm tra biến này để loading trang khi gọi dữ liệu
  public flags: boolean = false; //Kiểm tra biến này trước khi lưu thay đổi giá trị false và thay dổi khi gọi funct callBackSubmit vor timeOutFunct

  constructor(
    public globals: globals,
    private fbInfo: FormBuilder,
    private serviceAlert: AlertActionService,
    public dialogRef: MatDialogRef<ProcessComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  dataList = [];
  total = 0;
  public groupId = 0;
  dataSelected: any[] = [];
  getSelectedOptions(e: any) {
    // Lấy tất cả các phần tử từ danh sách
    const allOptions = this.shoesList.options.map((option) => {
      return { ...option.value, selected: option.selected };
    });
    // Lọc các phần tử đã được chọn
    const selectedOptions = allOptions.filter((option) => option.selected);

    this.dataSelected = selectedOptions;
    console.log(selectedOptions);
  }
  // INSERT ================================================================
  insert = () => {
    if (this.submit == false) {
      this.submit = true; //
      const arr_user: any = this.dataSelected.map((option) => option["id"]);
      if (arr_user?.length == 0) return;

      const params: IParamInsertUserGroup = {
        group_id: this.groupId,
        arr_user: arr_user,
      };
      UserGroupPermissionService.insert$(params, this.serviceAlert)
        .pipe(
          take(1),
          finalize(() => {
            this.submit = false;
          })
        )
        .subscribe((res) => {
          this.dialogRef.close(true);
        });
    }
  };
  submit = false;
  // END ================================================================
  ngOnInit() {
    console.log("this.data", this.data);
    this.groupId = this.data;
    this.fmInfoConfig();
    this.send({});
  }
  onConfirm() {
    if (this.fm.controls.amount.value < 1)
      return this.serviceAlert.warn("info", "warningAmountPackageBox");
    this.dialogRef.close({
      data: { ...this.data, quantity: this.fm.controls.amount.value },
    });
  }
  ngOnDestroy() {
    if (this.connect) {
      this.connect.unsubscribe();
    }
  }
  fmInfoConfig() {
    let config: any = {
      search: ["", []],
    };

    this.fm = this.fbInfo.group(config);
    this.loading = false;
  }
  sendParams: any;
  send = (sendParams: any = {}) => {
    this.loading = true;
    this.sendParams = {
      lastId: sendParams?.lastId || this.globals.lastIdDefault,
      keySearch: sendParams?.keySearch || "",
      start_date: sendParams.start_date,
      end_date: sendParams.end_date,
    };

    Hrm_StaffService.get_list$(this.sendParams, this.serviceAlert)
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((res) => {
        this.dataList = res.data;
        this.total = res.rowTotal;
      });
  };
}
