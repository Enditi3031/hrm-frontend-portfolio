import { globals } from "~/common-globals";
import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { AlertActionService } from "~/component/alert";
import {
  IHrmProcessPromotionHistory,
  IHrmPromotionHistory,
} from "~/services/api/hrm";
import { Hrm_PromoHistoryService } from "~/services/api/hrm/promo_history.service";
import { finalize, take } from "rxjs/operators";

@Component({
  selector: "app-process-promo-history",
  templateUrl: "./process.component.html",
})
export class ProcessPromoHistory {
  constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    public dialogRef: MatDialogRef<ProcessPromoHistory>,
    private alertActionService: AlertActionService,
    @Inject(MAT_DIALOG_DATA) public data: Partial<IHrmPromotionHistory>
  ) {}
  disable = true;
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;

  ngOnInit(): void {
    this.fmInfoConfig(this.data);
  }

  fmInfoConfig(item: Partial<IHrmPromotionHistory>) {
    console.log("item:", item);
    const config = {
      hrm_staff_id: [item.hrm_staff_id || 0, [Validators.required]],
      promotion_date: [item.promotion_date || "", [Validators.required]],
      old_position: [item.old_position || "", [Validators.required]],
      new_position: [item.new_position || "", [Validators.required]],
      promotion_type: [item.promotion_type || "", [Validators.required]],
      note: [item.note || ""],
    };
    this.formGroup = this.fbInfo.group(config);
  }

  onSelectStaff(staff: any) {
    if (staff && staff.positionName) {
      this.formGroup.patchValue({
        old_position: staff.positionName,
      });
    }
  }

  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) return;
    this.loadingBtn = true;
    const value = this.formGroup.getRawValue();
    console.log("id", this.data.id);
    console.log("value tu form:", value);
    if (this.data.id) {
      Hrm_PromoHistoryService.update$(
        {
          id: this.data.id,
          hrm_staff_id: value.hrm_staff_id,
          promotion_date: value.promotion_date,
          old_position: value.old_position,
          new_position: value.new_position,
          promotion_type: value.promotion_type,
          note: value.note,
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
      Hrm_PromoHistoryService.insert$(
        {
          hrm_staff_id: value.hrm_staff_id,
          promotion_date: value.promotion_date,
          old_position: value.old_position,
          new_position: value.new_position,
          promotion_type: value.promotion_type,
          note: value.note,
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
