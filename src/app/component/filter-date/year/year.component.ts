import { Component, OnInit, Output, EventEmitter, Input } from "@angular/core";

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

export const MY_FORMATS = {
  parse: {
    dateInput: "YYYY",
  },
  display: {
    dateInput: "YYYY",
    monthYearLabel: "MMM YYYY",
    dateA11yLabel: "LL",
    monthYearA11yLabel: "MMMM YYYY",
  },
};

@Component({
  selector: "app-year",
  templateUrl: "./year.component.html",
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE, MAT_MOMENT_DATE_ADAPTER_OPTIONS],
    },
    { provide: MAT_DATE_FORMATS, useValue: MY_FORMATS },
  ],
})
export class YearValueComponent implements OnInit {
  @Input()  year = moment();
  @Output("yearValue") change: any = new EventEmitter();

  public today = new Date();


  public max = moment().endOf("year");

  constructor() {}

  ngOnInit() {
    console.log('teau', this.year);
    
  }

  chosenYearHandler = (
    normalizedYear: Moment,
    datepicker: MatDatepicker<Moment>
  ) => {
    this.year = normalizedYear;

    this.change.emit(this.year);

    datepicker.close();
  };
}
