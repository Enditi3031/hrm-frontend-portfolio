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
export class YearComponent implements OnInit, OnDestroy, OnChanges{

  constructor() { }


  @Input() input = new FormControl('');
  @Input() label = 'year';
  @Input() hinLabel = '';
  @Input() class = '';
  @Input() isOutline = true;


  year = moment();

  subs = new Subscription();

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['input']){
      this.year = moment(this.input.value,'YYYY');
    }
  }

  ngOnInit() {
    this.subs.add(this.input.valueChanges.subscribe((v)=>{
      this.year = moment(v,'YYYY');
    }))
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  chosenYearHandler = (
    normalizedYear: Moment,
    datepicker: MatDatepicker<Moment>
  ) => {
    this.year = normalizedYear;
    this.input.setValue(+ moment(normalizedYear).format('YYYY'));
    datepicker.close();
  };

}
