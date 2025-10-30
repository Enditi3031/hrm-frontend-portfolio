import { Component, OnInit, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

import { take, finalize } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { Hrm_CertificateService } from "~/services/api/hrm/certificate.service";

import { ICertificate } from "~/services/api/hrm/hrm.interface";

@Component({
  selector: "app-process-account",
  templateUrl: "./process.component.html",
})
export class ProcessCertificateComponent implements OnInit {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ProcessCertificateComponent>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA)
    public data: Partial<ICertificate>
  ) {}

  formGroup: FormGroup;
  loadingBtn = false;
  loading = true;
  currentStaffInfo: any = null;
  ngOnInit(): void {
    if (this.data.id && this.data.hrm_staff_id && this.data.staff_name) {
      this.currentStaffInfo = {
        id: this.data.hrm_staff_id,
        name: this.data.staff_name,
      };
    }
    this.fmInfoConfig(this.data);
  }
  
  fmInfoConfig(item: Partial<ICertificate>) {
    const config = {
      certificateName: [item.certificate_name || "", Validators.required],
      issuer: [item.issuer || "", Validators.required],
      note: [item.note || ""],

      tb_file_id: [+item.tb_file_id || 0],
      hrm_staff_id: [+item.hrm_staff_id || 0, Validators.required],
    };

    this.formGroup = this.fbInfo.group(config);
  }

  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) {
      this.alertActionService.error(
        "Vui lòng điền đầy đủ các trường bắt buộc."
      );
      return;
    }
    this.loadingBtn = true;
    const value = this.formGroup.getRawValue();
    console.log(value);
    if (this.data.id !== undefined && this.data.id !== null) {
      Hrm_CertificateService.update$(
        {
          id: this.data.id,
          certificate_name: value.certificateName,
          issuer: value.issuer,
          note: value.note,
          tb_file_id: +value.tb_file_id,
          hrm_staff_id: +value.hrm_staff_id,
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

    Hrm_CertificateService.insert$(
      {
        certificate_name: value.certificateName,
        issuer: value.issuer,
        note: value.note,
        tb_file_id: +value.tb_file_id,
        hrm_staff_id: +value.hrm_staff_id,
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
  }
}
