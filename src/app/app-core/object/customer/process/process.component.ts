import { Component, Inject, OnInit } from "@angular/core";
import { globals } from "~/common-globals";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { AlertActionService } from "~/component/alert";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { F } from "~/services/api";
import { finalize, take } from "rxjs/operators";
import { ICustomer, IParamInsertCustomer } from "~/services/api/config";
import { Config_ConfigCustomerService } from "~/services/api/config/config_customer.service";

@Component({
  selector: 'app-process',
  templateUrl: './process.component.html',
  styleUrls: ['./process.component.scss']
})
export class ProcessComponent implements OnInit {

  constructor(
    public globals: globals,
    private fbInfo: FormBuilder,
    private alertActionService: AlertActionService,
    public dialogRef: MatDialogRef<ProcessComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Partial<ICustomer>
  ) {}

  private subs = new Subscription();
  fm: FormGroup;
  loading = false;
  loadingBtn = false;
  ngOnInit() {
    this.fmInfoConfig(this.data);
  }
  ngOnDestroy() {
    this.subs.unsubscribe();
  }
  fmInfoConfig(item: Partial<ICustomer>) {
    const config: F<IParamInsertCustomer> = {
      code: [item.code || "", [Validators.required]],
      name: [item.name || "", [Validators.required]],
      tax_code: [item.tax_code || ""],
      phone: [item.phone || ""],
      email: [item.email || ""],
      address: [item.address || ""],
      note: [item.note || ""],
      id: [item.id || 0],
    };
    this.fm = this.fbInfo.group(config);
    this.loading = false;
    this.loadingBtn = false;
  }
  /* =========================== PROCESS =========================== */
  onProcess = () => {
    if (!this.fm.valid || this.loadingBtn) return;
    const value = this.fm.getRawValue();
    if (!this.data.id) {
      Config_ConfigCustomerService.insert$(value, this.alertActionService)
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
    Config_ConfigCustomerService.update$(value, this.alertActionService)
      .pipe(
        take(1),
        finalize(() => {
          this.loadingBtn = false;
        })
      )
      .subscribe(() => {
        this.dialogRef.close(true);
      });
  };
}

