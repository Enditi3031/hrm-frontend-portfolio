import { Component, OnInit, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { globals } from "~/common-globals";
import { Admin_AccountService } from "~/services/api/admin/account.service";
import { IAccount } from "~/services/api/admin";
import { finalize, take } from "rxjs/operators";
import { IStaff } from "~/services/api/hrm";

@Component({
  selector: "app-process-account",
  templateUrl: "./process.component.html",
})
export class ProcessComponent implements OnInit {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ProcessComponent>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IAccount>
  ) {}

  formGroup: FormGroup;
  loadingBtn = false;
  loading = true;

  staff: Partial<IStaff> = {};

  ngOnInit(): void {
    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<IAccount>) {
    const config = {
      name: [item.name || "", Validators.required],
      username: [item.username || "", [Validators.required]],
      password: [""],
      phone: [item.phone || ""],
      staff_id: [item.staff_id || 0],
    };
    this.staff = {
      code: item.staff_code || "",
      name: item.staff_name || "",
    };
    this.formGroup = this.fbInfo.group(config);
    if (!item.id) {
      this.formGroup.controls.password.setValidators([
        Validators.required,
        Validators.minLength(8),
      ]);
    }
  }

  changeStaff(item: IStaff): void {
    this.formGroup.controls.phone.setValue(item.phone || "");
    this.formGroup.controls.username.setValue(item.email || "");
    this.formGroup.controls.name.setValue(item.name || "");
  }

  //========================== SUBMIT ==========================
  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) return;
    this.loadingBtn = true;
    const value = this.formGroup.getRawValue();
    if (+this.data.id) {
      Admin_AccountService.update$(
        {
          id: this.data.id,
          username: value.username,
          name: value.name,
          phone: value.phone,
          staff_id: value.staff_id,
        },
        this.alertActionService
      )
        .pipe(
          take(1),
          finalize(() => {
            this.loadingBtn = false;
          })
        )
        .subscribe(() => {
          this.dialogRef.close(true);
        });
      return;
    }

    Admin_AccountService.insert$(value, this.alertActionService)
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
}
