import { ChangeDetectorRef, Component, ViewChild } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatSelectionList } from "@angular/material/list";
import * as moment from "moment";
import { finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert";
import { ICalendarWorkShift } from "~/services/api/config";
import { CalendarWorkShift_Service } from "~/services/api/config/config-calendar/config_calendar_work_shift.service";
import { Hrm_StaffService, IStaff } from "~/services/api/hrm";

@Component({
    selector:"app-create-over-time",
    templateUrl:"./create-overtime.component.html",
    styleUrls:["./create-overtime.component.scss"]
})
export class Create_OverTime_Component{
 constructor(
    public fbInfo: FormBuilder,
    public globals: globals,
    //public dialogRef: MatDialogRef<ConfigCalendarWorkShiftProcess>,
    private alertActionService: AlertActionService,
    //@Inject(MAT_DIALOG_DATA) public data: Partial<ICalendarWorkShift>
    private cdr: ChangeDetectorRef,
  ) {}
  formGroup!: FormGroup;
  loadingBtn = false;
  loading = true;
  @ViewChild("shoes") shoesList: MatSelectionList;

  dataStaff: any[] = [];
  total: number = 0;
  lastId: number;
  dataStaffSelected: any[] = []
  dataSelected: number[] = [];
  getSelectedOptions(e: any) {
    // Lấy tất cả các phần tử từ danh sách
    const allOptions = this.shoesList.options.map((option) => {
      return { ...option.value, selected: option.selected };
    });
    // Lọc các phần tử đã được chọn
    const selectedOptions = allOptions.filter((option) => option.selected);

    // lọc các phần thử lấy mảng id, id bằng null không lấy.
    this.dataStaffSelected = selectedOptions
    this.dataSelected = selectedOptions
      .map((item) => item.id)
      .filter((id) => id != null);
    //this.dataSelected = selectedOptions;
    console.log(selectedOptions);
    this.isAllSelected = this.shoesList.options.toArray().every(o => o.selected);

  }
  ngOnInit(): void {
    this.fmInfoConfig({});
    // Khi form đã khởi tạo xong thì theo dõi 2 field
    this.formGroup.get("work_time_type_id")?.valueChanges.subscribe(() => {
      this.getlist();
    });

    this.formGroup.get("date_work")?.valueChanges.subscribe(() => {
      this.getlist();
    });
  }

  fmInfoConfig(item: Partial<ICalendarWorkShift>) {
    const config = {
      date_work: [item.date_work || moment().format('YYYYMMDD'), [Validators.required]],
      work_time_type_id: [ 0,[Validators.required]],
      name_worktime_type: [item.name_worktime_type || 0],
      note: [item.note || ""],
    };
    this.formGroup = this.fbInfo.group(config);
  }
  onSubmit(): void {
    if (this.loadingBtn || !this.formGroup.valid) return;
    this.loadingBtn = true;
    const value = this.formGroup.getRawValue();
    // console.log("id", this.data.id);
    // console.log("value tu form:", value);
    // console.log("status", this.data);

    console.log("selected", this.dataSelected);
    // if (this.data.id) {
    //   CalendarWorkShift_Service.update$(
    //     {
    //       id: this.data.id,
    //       date_work: value.date_work,
    //       calendar_worktime_type_id: value.work_time_type_id,
    //       note: value.note,
    //     },
    //     this.alertActionService
    //   )
    //     .pipe(
    //       take(1),
    //       finalize(() => {
    //         this.loadingBtn = false;
    //       })
    //     )
    //     .subscribe(() => {
    //       this.dialogRef.close(true);
    //     });
    // } else {
      CalendarWorkShift_Service.insert_many$(
        {
          date_work: value.date_work,
          calendar_worktime_type_id: value.work_time_type_id,
          note: value.note,
          hrm_staff_ids: this.dataSelected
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
          //this.dialogRef.close(true);
        });
    // }
  }

  getlist() {
    const date_work = this.formGroup.get("date_work")?.value;
    const work_time_type_id = this.formGroup.get("work_time_type_id")?.value;

    // chỉ gọi khi đủ điều kiện (có giá trị hợp lệ)
    if (!date_work || !work_time_type_id) return;
    const params: any = {
      lastId: this.globals.lastIdDefault,
      keySearch: "",
      start_date: "",
      end_date: "",
      worktime_type_id: work_time_type_id,
      date_work,
    };
    console.log(params);
    Hrm_StaffService.get_list_available_staffs$(params, this.alertActionService)
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((res) => {
        this.dataStaff = res.data ?? [];
        this.total = res.rowTotal  ?? 0;
        this.lastId = res.lastId;
      });
    // CalendarWorkShift_Service.get_list_staff_by_worktime_type$(params, this.alertActionService)
    // .pipe(
    //     take(1),
    //     finalize(() => {this.loading = false})
    // )
    // .subscribe((res)=>{
    //     this.dataStaff = res.data ??[];
    //     this.total = res.rowTotal ?? 0;
    //     this.lastId = res.lastId
    // })
  }

isAllSelected = false;


toggleAllSelection(): void {
  if (!this.shoesList) return;

  this.isAllSelected = !this.isAllSelected;

  this.shoesList.options.forEach((option) => {
    option.selected = this.isAllSelected;
  });

  this.getSelectedOptions(null); // cập nhật lại danh sách đã chọn
  this.cdr.detectChanges()
}



}