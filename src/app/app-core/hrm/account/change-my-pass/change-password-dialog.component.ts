import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { ActivatedRoute, Router } from "@angular/router";
import { Subscription } from "rxjs";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { Admin_AccountService } from "~/services/api/admin/account.service";
import { finalize, take } from "rxjs/operators";

@Component({
  selector: "app-change-password-dialog",
  templateUrl: "./change-password-dialog.component.html",
  styleUrls: ["./change-password-dialog.component.scss"],
})
export class ChangeMyPasswordDialogComponent implements OnInit, OnDestroy {
  public fm: FormGroup;

  constructor(
    public router: ActivatedRoute,
    public navigate: Router,
    public globals: globals,
    public fmBuilder: FormBuilder,
    private serviceAlert: AlertActionService,
    public dialogRef: MatDialogRef<ChangeMyPasswordDialogComponent>,
    public snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  loading: boolean = true;
  subs = new Subscription();
  public id: number = 0;

  //----------------ENUM VARIABLES----------------
  readonly TIMEOUT_VALUE = 10000;

  //-----------------TABLE VARIABLES-----------------

  params: any = {};

  ngOnInit() {
    this.fmConfig();
    this.loading = false;
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  //==========================CHANGE PASSWORD ACCOUNT==========================
  loadingBtn = false;
  changePassword(): void {
    const newPassword = this.fm.value.newPassword;
    const retypeNewPassword = this.fm.value.retypeNewPassword;
    if (retypeNewPassword !== newPassword) {
      this.serviceAlert.error("passwordNotValid");
      return;
    }
    const param = {
      username: this.data.user_nm,
      password: newPassword,
    };
    if (this.loadingBtn) return;
    if (!this.fm.valid) return;
    this.loadingBtn = true;
    Admin_AccountService.change_password$(param, this.serviceAlert)
      .pipe(
        take(1),
        finalize(() => {
          this.loadingBtn = false;
        })
      )
      .subscribe(() => {
        this.dialogRef.close(true);
      });
  }
  handleChangePassword() {
    const newPassword = this.fm.value.newPassword;
    const retypeNewPassword = this.fm.value.retypeNewPassword;
    const passOld = this.fm.value.passOld;

    // IO.sendRequest(
    //   admin_service.change_password,
    //   [this.data.id, passOld, newPassword, retypeNewPassword],
    //   this.callBackChangePassword,
    //   true,
    //   this.timeOutFunctUpdate
    // );
  }

  callBackChangePassword = (requestInfo: any, result: any) => {
    if (+result["proc_status"] === 1) {
      this.serviceAlert.updateSuccess(result["proc_message"]);
      this.dialogRef.close({
        newPassword: this.fm.value.newPassword,
      });
      return;
    }
    this.serviceAlert.error(result["proc_message"]);
    this.loading = false;
  };

  fmConfig(item: any = "") {
    item = item && typeof item === "object" ? item : {};

    this.fm = this.fmBuilder.group({
      passOld: ["", []],
      newPassword: ["", [Validators.required]],
      retypeNewPassword: ["", [Validators.required]],
    });
  }

  timeOutFunctUpdate = (e: any) => {
    this.serviceAlert.errorTimeout();
    this.loading = false;
  };
}
