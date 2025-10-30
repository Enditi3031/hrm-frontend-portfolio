import { Component, Inject } from "@angular/core";
import { Form, FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { de } from "date-fns/locale";
import { config } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IHrmDiscipline } from "~/services/api/hrm";
import { Hrm_DisciplineService } from "~/services/api/hrm/discipline.service";

@Component({
  selector: "app-process-hrm-discipline",
  templateUrl: "./process.component.html",
})
export class ProcessHrmDiscipline {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ProcessHrmDiscipline>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IHrmDiscipline>
  ) {}
  disable = true;
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;

  ngOnInit(): void {
    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<IHrmDiscipline>) {
    console.log("item:", item);
    const config = {
      hrm_staff_id: [item.hrm_staff_id || 0, [Validators.required]],
      config_discipline_id: [
        item.config_discipline_id || 0,
        [Validators.required],
      ],
      reason: [item.reason || "", [Validators.required]],
      decision_no: [item.decision_no || "", [Validators.required]],
      decision_date: [item.decision_date || "", [Validators.required]],
      effective_date: [item.effective_date || "", [Validators.required]],
      signer: [item.signer || "", [Validators.required]],
      note: [item.note || ""],
      actual_amount: [item.actual_amount || 0, [Validators.min(0)]],
      status: [item.status_id || "0"],
    };
    this.formGroup = this.fbInfo.group(config);
  }

  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) return;
    this.loadingBtn = true;
    const value = this.formGroup.getRawValue();
    console.log("id", this.data.id);
    console.log("value tu form:", value);
    if (this.data.id) {
      Hrm_DisciplineService.update$(
        {
          id: this.data.id,
          hrm_staff_id: value.hrm_staff_id,
          config_discipline_id: value.config_discipline_id,
          reason: value.reason,
          decision_no: value.decision_no,
          decision_date: value.decision_date,
          effective_date: value.effective_date,
          signer: value.signer,
          note: value.note,
          actual_amount: +value.actual_amount,
          status: value.status,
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
    } else {
      Hrm_DisciplineService.insert$(
        {
          hrm_staff_id: value.hrm_staff_id,
          config_discipline_id: value.config_discipline_id ,
          reason: value.reason,
          decision_no: value.decision_no,
          decision_date: value.decision_date,
          effective_date: value.effective_date,
          signer: value.signer,
          note: value.note,
          actual_amount: +value.actual_amount,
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
}
