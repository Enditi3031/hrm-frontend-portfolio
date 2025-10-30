import { Component, Inject } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { IProcessWorkTime, IWorkTimeType } from "~/services/api/config";
import { Config_Break_Time_Service } from "~/services/api/config/config-calendar/config_break_time.service";
import { Config_WorkTime_TypeService } from "~/services/api/config/config_worktime_type.service";

@Component({
  selector:"app-process-breaktiem",
  templateUrl:"./process-break-time.component.html"
})
export class Config_BreakTime_Process {
  constructor(
    public globals: globals,
    private fbInfo: FormBuilder,
    private alertActionService: AlertActionService,
    public dialogRef: MatDialogRef<Config_BreakTime_Process>,
    @Inject(MAT_DIALOG_DATA) public data: Partial<any>
  ) {}
  fm: FormGroup;
  loading: boolean = true;
  loadingBtn: boolean = false;
  dataById:any;
  ngOnInit() {
    if(this.data?.item?.break){
       this.getBreakTimeById(this.data?.item?.break)
    }else{
      this.fmInfoConfig({});
    }
    //this.getBreakTimeById(this.data.item.break)
    //this.fmInfoConfig({});
  }
  getBreakTimeById(id:number){
     Config_Break_Time_Service.get_by_id$(
      {id},
      this.alertActionService
    )
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((res) => {
        this.dataById = res.data ;
        this.fmInfoConfig(this.dataById);
        console.log("dataById", this.dataById)
      });
  }
  fmInfoConfig(data: Partial<any>) {
    let config: any = {
      title: [data[2] || "", [Validators.required]],
      start: [data[3] || "0000", [Validators.required]],
      end: [data[4] || "0000", [Validators.required]],
      note: [data[5] || ""],
    };
    this.fm = this.fbInfo.group(config);
    this.loading = false;
  }
  //========================== SUBMIT ==========================
  onProcess = () => {
    if (!this.fm.valid || this.loadingBtn) return;
    this.loadingBtn = true;
    let value = {
      title: this.fm.value.title,
      start:
        this.fm.value.start.length === 4
          ? this.fm.value.start + "00"
          : this.fm.value.start,
      end:
        this.fm.value.end.length === 4
          ? this.fm.value.end + "00"
          : this.fm.value.end,
      note: this.fm.value.note,
    };
    console.log("id:", this.data.id);
    console.log("data id:", this.data);
    console.log("value:", value);
    if (this.data.item !== undefined) {
      Config_Break_Time_Service.update$(
        {
          id: this.data.item.break,
          title: value.title,
          start_time: value.start,
          end_time: value.end,
          note: value.note,
          work_time_type_id: this.data.id,
        },
        this.alertActionService
      )
        .pipe(
          take(1),
          finalize(() => {
            this.loadingBtn = false;
          })
        )
        .subscribe((res) => {
          this.dialogRef.close(true);
        });
    } else {
      Config_Break_Time_Service.insert$(
        {
          title: value.title,
          start_time: value.start,
          end_time: value.end,
          note: value.note,
          work_time_type_id: this.data.id,
        },
        this.alertActionService
      )
        .pipe(
          take(1),
          finalize(() => {
            this.loadingBtn = false;
          })
        )
        .subscribe((res) => {
          this.dialogRef.close(true);
        });
    }

    // if (+this.data.id > 0) {
    //     Config_WorkTime_TypeService.update$({ ...value, id: this.data.id }, this.alertActionService)
    //         .pipe(take(1), finalize(() => {
    //             this.loadingBtn = false;
    //         })).subscribe((res) => {
    //             this.dialogRef.close(true)
    //         })
    // } else {
    //     Config_WorkTime_TypeService.insert$(value, this.alertActionService)
    //         .pipe(take(1), finalize(() => {
    //             this.loadingBtn = false;
    //         })).subscribe((res) => {
    //             this.dialogRef.close(true)
    //         })
    // }
  };
}
