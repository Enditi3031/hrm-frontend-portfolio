import { Subscription } from "rxjs";
import {
  Component,
  Input,
  OnInit,
  TemplateRef,
  OnDestroy,
  Output,
  EventEmitter,
} from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { FilterDateComponent } from "../filter-date/filter-date.component";
import * as moment from "moment";
import { take } from "rxjs/operators";
import { FormControl } from "@angular/forms";

@Component({
  selector: "app-header-mat",
  templateUrl: "./header-mat.component.html",
  styleUrls:['./header-mat.component.scss']
})
export class HeaderMatComponent implements OnInit, OnDestroy {
  constructor(private dialog: MatDialog) {}

  @Input() title = "";
  @Input() titleEnd = "";
  @Input() type: "dialog" | "card" = "card";
  @Input() templates: TemplateRef<any>[] = [];
  @Input() label_btn = "";
  @Input() color_btn = "green";
  @Input() from_date = "";
  @Input() widthDialog = "550px";
  @Input() to_date = "";
  @Input() isSearch = false;
  @Input() filterYear = false;
  @Input() subSmall = false;
  @Input() isFilterDate = false;
  @Output() e_filter_date = new EventEmitter<{
    start: string;
    end: string;
    start_format: string;
    end_format: string;
    year: string;
  }>();
  @Output() e_change = new EventEmitter<{}>();
  @Output() e_search = new EventEmitter<string>();
  @Output() e_year = new EventEmitter<string>();
  @Output() e_month = new EventEmitter<string>();
  @Output() e_click_btn = new EventEmitter<boolean>();
  @Input() subTitle = "";
  @Input() typeFilterDate :'all' | 'months'= 'all';

  subs = new Subscription();
  @Input() year_control:FormControl = null;
  @Input() month_control:FormControl = null;


  ngOnInit(): void {
   if(this.year_control){
    this.subs.add(this.year_control.valueChanges.subscribe((v)=>{
      if(v && moment(v,'YYYY').isValid()) this.e_year.emit(this.year_control.value);
    }))
   }

   if(this.month_control){
    this.subs.add(this.month_control.valueChanges.subscribe((v)=>{
      if(v && moment(v,'YYYYMM').isValid()) this.e_month.emit(this.month_control.value);
    }))
   }
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  openFilterDate(): void {
    const dialogRef = this.dialog.open(FilterDateComponent, {
      width: this.widthDialog,
      data: {
        start: this.from_date,
        end: this.to_date,
        filterYear: this.filterYear,
        type:this.typeFilterDate,

      },
    });
    dialogRef.afterClosed().pipe(take(1)).subscribe((result) => {
      if (result && result.skip) {

        this.e_filter_date.emit({
          start: result.data.start || "",
          end: result.data.end || "",
          start_format: moment(result.data.start || "", "DD/MM/YYYY").format(
            "YYYYMMDD"
          ),
          end_format: moment(result.data.end || "", "DD/MM/YYYY").format(
            "YYYYMMDD"
          ),
          year: result.data.year || "",
        });
      }
    });
  }
}
