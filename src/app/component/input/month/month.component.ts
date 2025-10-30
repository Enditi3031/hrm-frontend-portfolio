import { Component, OnInit, Output, EventEmitter, Input, OnDestroy, OnChanges, SimpleChanges } from "@angular/core";
import * as moment from "moment";
import { Moment } from "moment";
import {
  MomentDateAdapter,
  MAT_MOMENT_DATE_ADAPTER_OPTIONS,
} from "@angular/material-moment-adapter";
import {
  DateAdapter,
  MAT_DATE_LOCALE,
  MAT_DATE_FORMATS,
} from "@angular/material/core";

import { MatDatepicker } from "@angular/material/datepicker";
import { FormControl } from "@angular/forms";
import { Subscription } from "rxjs";

export const MY_FORMATS = {
  parse: {
    dateInput: "MM/YYYY", // Cập nhật format để bao gồm tháng
  },
  display: {
    dateInput: "MM/YYYY", 
    monthYearLabel: "MMM YYYY", 
    dateA11yLabel: "LL", 
    monthYearA11yLabel: "MMMM YYYY",
  },
};

@Component({
  selector: 'app-month',
  templateUrl: './month.component.html',
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE, MAT_MOMENT_DATE_ADAPTER_OPTIONS],
    },
    { provide: MAT_DATE_FORMATS, useValue: MY_FORMATS },
  ],
})
export class MonthComponent implements OnInit, OnDestroy, OnChanges {
  @Input() input = new FormControl('');
  @Input() label = 'Month & Year';
  @Input() hinLabel = '';
  @Input() class = '';
  @Input() isOutline = true;

  monthYear = moment(); // Cập nhật để lưu cả tháng và năm
  subs = new Subscription();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['input']) {
      this.monthYear = moment(this.input.value, 'YYYYMM'); // Parse lại giá trị
    }
  }

  ngOnInit() {
    this.subs.add(this.input.valueChanges.subscribe((v) => {
      this.monthYear = moment(v, 'YYYYMM');
    }));
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  chosenMonthHandler = (normalizedMonth: Moment, datepicker: MatDatepicker<Moment>) => {
    this.monthYear = normalizedMonth;
    this.input.setValue(moment(normalizedMonth).format('YYYYMM')); // Lưu lại cả tháng & năm
    datepicker.close();
  };
}