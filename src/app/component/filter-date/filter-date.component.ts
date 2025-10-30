import {
  Component,
  OnInit,
  OnChanges,
  Inject,
  ChangeDetectorRef,
} from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import * as moment from "moment";

@Component({
  selector: "component-filter-date",
  templateUrl: "./filter-date.component.html",
  providers: [],
})
export class FilterDateComponent implements OnInit, OnChanges {
  constructor(
    private cd: ChangeDetectorRef,
    @Inject(MAT_DIALOG_DATA) public data: any,
    public dialog: MatDialogRef<FilterDateComponent>
  ) { }

  value = moment();
  max: any = "";
  min: any = "";
  public filterYear = false;

  public date = {
    start: moment().toDate(),
    end: moment().toDate(),
    year: moment().year(),
  };
  key_board_date_start = "";
  key_board_date_end = "";

  ngOnInit() {
    const item = this.filter.options.find((index: any) => index.value == (this.data.type == 'months' ? 2 : 1))
    this.filter._ini(item || {})
    this.filterYear = this.data.filterYear || false;
    this.date = {
      start: moment(this.data.start, "DD/MM/YYYY").toDate(),
      end: moment(this.data.end, "DD/MM/YYYY").toDate(),
      year: moment(this.data.year, "DD/MM/YYYY").year(),
    };
  }
  ngOnChanges(): void {
    this.cd.detectChanges();
  }

  public filter = {
    flags: true,

    active: this.data.type == 'months' ? 2 : 1,

    value: 0,

    min: <any>"",

    max: <any>"",

    options: <any>[
      { name: "option", value: 1 },
      {
        name: "year",
        value: 4,
        data: [],
      },
      {
        name: "quarter",
        value: 3,
        data: [{ value: 1 }, { value: 2 }, { value: 3 }, { value: 4 }],
      },
      {
        name: "month",
        value: 2,
        data: [
          { value: 1, select: true },
          { value: 2, select: false },
          { value: 3, select: false },
          { value: 4, select: false },
          { value: 5, select: false },
          { value: 6, select: false },
          { value: 7, select: false },
          { value: 8, select: false },
          { value: 9, select: false },
          { value: 10, select: false },
          { value: 11, select: false },
          { value: 12, select: false },
        ],
      },
    ],

    data: <any>[],

    _ini: (item: any = {}) => {
      if (item.value && item.value != 0) {
        this.filter.active = +item.value;
        this.filter.data = item.data || [];
        this.filter.process(
          this.filter.data.length > 0 && +this.filter.data[0].value > 0
            ? +this.filter.data[0].value
            : 0
        );
      }
    },

    process: (value = 0) => {
      if (value && value != 0) {
        this.filter.value = value;
        this.filter._getDate(this.filter.active);
      }
    },

    _getDate: (type: number) => {
      switch (type) {
        case 2:
          this.value = this.value.month(this.filter.value - 1);
          this.date.start = this.value.startOf("month").toDate();
          this.date.end = new Date(
            this.value.endOf("month").format("YYYY/MM/DD")
          );
          break;

        case 3:
          this.date.start = new Date(
            this.value
              .quarter(this.filter.value)
              .startOf("quarter")
              .format("YYYY/MM/DD")
          );
          this.date.end = new Date(
            this.value
              .quarter(this.filter.value)
              .endOf("quarter")
              .format("YYYY/MM/DD")
          );
          break;
        default:
          break;
      }

      return;
    },
  };

  yearValue = (e: any) => {
    this.value = e;
    this.filter.min = this.value.startOf("year").toDate();
    this.filter.max = this.value.endOf("year").toDate();

    this.date.start = this.value.startOf("year").toDate();
    this.date.end = this.value.add(6, "months").subtract(1, "day").toDate(); //ngày cuối của tháng thứ 6
    this.date.year = this.value.year(); //ngày cuối của tháng thứ 6
  };

  processMonthSix = (skip = true) => {
    setTimeout(() => {
      if (this.filter.active == 4) {
        if (skip) {
          if (this.filter.min && this.date.start <= this.filter.min) {
            this.date.start = this.filter.min;
          }

          this.date.end = new Date(
            moment(this.date.start)
              .add(this.data.numberFilterDate || 6, "months")
              .subtract(1, "day")
              .format("YYYY/MM/DD")
          );
        } else {
          if (this.filter.max && this.date.end >= this.filter.max) {
            this.date.end = this.filter.max;
          }
          this.date.start = new Date(
            moment(this.date.end).subtract(this.data.numberFilterDate || 6, "months").format("YYYY/MM/DD")
          );
        }
      }
      if (this.filter.active == 1) {
        if (skip) {
          this.max = moment().add(this.data.numberFilterDate || 6, "months").subtract(1, "day").toDate();
        } else {
          this.min = moment().subtract(this.data.numberFilterDate || 6, "months").subtract(1, "day").toDate();
        }
      }
    }, 100);
  };

  onSubmit = () => {
    const data = this.date;

    this.dialog.close(
      {
        skip: true,
        data: {
          ...data,
          end: !this.filterYear ? data.end : moment(data.end).endOf('year')
        }
      });
  };

  keyUpInputDateStart(event: any): void {
    this.key_board_date_start = moment(
      (event.target as HTMLInputElement).value,
      "DD/MM/YYYY"
    ).format("DD/MM/YYYY");
  }

  focusoutInputDateStart(): void {
    if (
      !this.key_board_date_start ||
      this.key_board_date_start == "Invalid date"
    )
      return;
    this.date.start = moment(this.key_board_date_start, "DD/MM/YYYY").toDate();
  }

  keyUpInputDateEnd(event: any): void {
    this.key_board_date_end = moment(
      (event.target as HTMLInputElement).value,
      "DD/MM/YYYY"
    ).format("DD/MM/YYYY");
  }

  focusoutInputDateEnd(): void {
    if (!this.key_board_date_end || this.key_board_date_end == "Invalid date")
      return;
    this.date.end = moment(this.key_board_date_end, "DD/MM/YYYY").toDate();
  }
}
