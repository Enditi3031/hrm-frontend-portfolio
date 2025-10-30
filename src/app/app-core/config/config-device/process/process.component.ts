import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IDevice, IProcessDevice } from "~/services/api/config";
import { ConfigDeviceService } from "~/services/api/config/config_device.service";

@Component({
    selector:"app-process-device",
    templateUrl:"./process.component.html"
})
export class ConfigDeviceProcess{
    constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ConfigDeviceProcess>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IDevice>
  ) { }
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;

  ngOnInit(): void {
    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<IDevice>) {
    const config = {
      ipadd_device: [item.ipadd_device || '', [Validators.required]],
      portno_device : [item.portno_device || '', [Validators.required]],
      serial_no: [item.serial_no || '', [Validators.required]],
      note: [item.note || ''],
      password: [item.password || ''],
      account:[item.account_name || '' ],
      name:[item.name || '' ,[Validators.required]],
      ipadd_hik:[item.ipadd_hik || '' ,],
    };
    this.formGroup = this.fbInfo.group(config);
  }

  //========================== SUBMIT ==========================
  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) return;
    this.loadingBtn = true;
    const value = this.formGroup.getRawValue();
    console.log("id:" , this.data.id);
    console.log("value tu form:",value);
    if (this.data.id) {
      ConfigDeviceService.update$(
        {
          id: this.data.id,
          ipadd_device: value.ipadd_device,
          portno_device: value.portno_device,
          serial_no: value.serial_no,
          note: value.note,
          password:value.password,
          account: value.account,
          name:value.name,
          ipadd_hik:value.ipadd_hik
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

    ConfigDeviceService.insert$(value, this.alertActionService)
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