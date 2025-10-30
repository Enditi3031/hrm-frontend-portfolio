import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
  TemplateRef,
} from "@angular/core";
import { FormControl } from "@angular/forms";
import * as moment from "moment";
import { Table } from "~/utils/models/table.interface";
import { merge, of, Subject, Subscription } from "rxjs";
import { debounceTime, switchMap, take } from "rxjs/operators";
import { CurrencyCode, CurrencySymbol, DateUtils } from "~/utils";
import { MatDialog } from "@angular/material/dialog";
import { FilterDateComponent } from "~/component/filter-date/filter-date.component";

@Component({
  selector: "table-new-main",
  templateUrl: "./main.component.html",
  styleUrls: ["./main.component.scss", "../../table/table.component.scss"],
})
export class MainComponent implements OnInit, OnChanges, OnDestroy {
  constructor(private dialog: MatDialog) {}

  @Input() dynamicOffset: 240 = 240;
  @Input() title: string = "";
  @Input() table: Table<any, any>;
  @Input() labelEmpty = "emptyData";
  @Input() data: any[] = [];
  @Input() template_footer: TemplateRef<HTMLElement>;
  @Input() template_header: TemplateRef<HTMLElement>;

  @Input() isSearch: boolean = false;
  @Input() isYear: boolean = false;
  @Input() isYearEnd: boolean = false;

  @Input() isDate: boolean = false;
  @Input() loading: boolean = false;
  @Input() isFooter: boolean = true;

  @Input() currencyCode: string = CurrencyCode.vnd;
  @Input() symbol: string = CurrencySymbol.vnd;

  @Input() action: {
    label: string;
    action: string;
    type: string;
    disabled: boolean;
    icon: string;
    color: string;
  }[] = [];
  @Output() on_action = new EventEmitter();

  @Output() e_change = new EventEmitter();

  loadingNext: boolean = false;

  totalCols: number = 0;

  search_control = new FormControl("");
  year_control = new FormControl(moment().format("YYYY"));
  year_end_control = new FormControl(moment().format("YYYY"));
  subs = new Subscription();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["table"] && changes["table"].isFirstChange()) {
      this.detectParam();
      this.detectTotalCol();
      this.detectTotalField();
    }

    if (changes["data"]) {
      if (this.loadingNext) {
        this.table.list_original = [...this.table.list_original, ...this.data];
        this.loadingNext = false;
      } else {
        this.table.list_original = this.data;
      }
    }
  }

  isShowSetupCol = false;
  maxFieldRow: number = 1;

  ngOnInit(): void {
    this.subs.add(
      merge(
        this.year_control.valueChanges,
        this.year_end_control.valueChanges,
        this.search_control.valueChanges
      )
        .pipe(
          debounceTime(500),
          switchMap(() => {
            return of({
              keySearch: this.search_control.value.trim(),
              year: +this.year_control.value,
              year_end: +this.year_end_control.value,
            });
          })
        )
        .subscribe(({ keySearch, year, year_end }) => {
          console.log("change");
          this.e_change.emit({
            ...(this.table.params || {}),
            lastId: 0,
            keySearch: keySearch,
            year: year,
            year_end: year_end,
          });
        })
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  getMore(): void {
    this.loadingNext = true;
    this.e_change.emit({
      ...this.table.params,
      lastId: this.table.lastId,
    });
  }

  trackByFn(index: number, item: any): number {
    return index;
  }

  formatDate(date: string): string {
    return DateUtils.formatDate({ date });
  }

  // -------------------SUPPORT-------------------

  detectTotalCol(): void {
    this.totalCols = this.table.cols.reduce((r, item) => {
      if (!item.child) return r + 1;
      return r + item.child.length;
    }, 0);
  }

  detectTotalField(): void {
    this.maxFieldRow = this.table.cols.reduce((r, item) => {
      if (!item.child_field || !item.child_field.length) return r;
      return Math.max(item.child_field.length, r);
    }, 1);
  }

  detectParam(): void {
    if (!this.table) return;
    if (this.table.params_default?.year)
      this.year_control.setValue(this.table.params_default.year);
    if (this.table.params_default?.year_end)
      this.year_end_control.setValue(this.table.params_default.year_end);
    if (this.table.params_default?.keySearch)
      this.search_control.setValue(this.table.params_default.keySearch);
  }

  openFilterDate(): void {
    const dialogRef = this.dialog.open(FilterDateComponent, {
      width: "550px",
      data: {
        start: moment(this.table.params.date_start, "YYYYMMDD").format(
          "DD/MM/YYYY"
        ),
        end: moment(this.table.params.date_end, "YYYYMMDD").format(
          "DD/MM/YYYY"
        ),
        type: "all",
      },
    });
    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((result) => {
        if (result && result.skip) {
          this.e_change.emit({
            ...this.table.params,
            lastId: 0,
            date_start: moment(result.data.start || "", "DD/MM/YYYY").format(
              "YYYYMMDD"
            ),
            date_end: moment(result.data.end || "", "DD/MM/YYYY").format(
              "YYYYMMDD"
            ),
          });
        }
      });
  }
}
