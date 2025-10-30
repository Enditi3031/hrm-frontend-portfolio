import { CurrencyCode, CurrencySymbol, WeekDays } from "~/utils";
import {
  Component,
  OnInit,
  ViewChild,
  Input,
  OnChanges,
  TemplateRef,
  ContentChild,
  Output,
  EventEmitter,
  SimpleChanges,
  ElementRef,
  Renderer2,
  AfterViewInit,
} from "@angular/core";
import { MatSort } from "@angular/material/sort";
import { MatPaginator } from "@angular/material/paginator";
import { MatTableDataSource } from "@angular/material/table";
import { MatDialog } from "@angular/material/dialog";
import { TranslateService } from "@ngx-translate/core";
import { globals } from "~/common-globals";
import { debounceTime, finalize, take } from "rxjs/operators";
import { ExcelService } from "~/services/export/export-excel.service";
import * as moment from "moment";
import { Subject, Subscription } from "rxjs";
import { FilterDateComponent } from "../filter-date/filter-date.component";
import { FileUtils, NumberUtils } from "~/utils";
import { Router } from "@angular/router";
import { AlertActionService } from "../alert/alert-action/alert-action.service";
import { ComponentDynamicService } from "../component-dynamic/component-dynamic.service";
import { environment } from "src/environments/environment";
import { DateUtils } from "~/utils/date/date.utils";
import { IFile, IInputSelectData } from "~/services/api";
import { ColsTable } from "~/utils/models/table.interface";
import { TableUtils } from "~/utils/data-application/table.utils";

@Component({
  selector: "component-table",
  templateUrl: "./table.component.html",
  styleUrls: ["./table.component.scss"],
})
export class ComponentTable implements OnInit, OnChanges, AfterViewInit {
  constructor(
    public globals: globals,
    private dialog: MatDialog,
    public router: Router,
    private ExcelService: ExcelService,
    private _translate: TranslateService,
    private alertActionService: AlertActionService,
    private renderer: Renderer2,
    private componentDynamicService: ComponentDynamicService
  ) {
    this.subscription = this.onModelChangeSubject
      .pipe(debounceTime(1000))
      .subscribe((value) => {
        this.params.key_search = value;
        this.params.keySearch = value;
        this.params.code = value;
        this.loadData(this.params);
      });
  }

  @Input() cols: Partial<ColsTable>[] = [];
  @Input() excelCols: any;
  @Input() templates: TemplateRef<any>[] = [];
  @Input() data: any = [];
  @Input() keys: any = {};
  @Input() isAction: boolean = true;
  @Input() sendParams: any = {};
  @Input() total: number;
  @Input() lastId: any;
  @Input() labelSearch = "search";
  @Input() hinNameExcel = "";
  @Input() numberFilterDate = 6;
  @Input() date: any = {
    start: moment().subtract(6, "months").format("YYYYMMDD"),
    end: moment().format("YYYYMMDD"),
  };
  @Input() boxShadow = true;
  @Input() class = "";
  @Input() stickyBottom = "position-sticky-bottom";
  @Input() header = true;
  @Input() titleShow = true;
  @Input() filterDate = true;
  @Input() searchStatus = false;
  @Input() search = true;
  @Input() footer = true;
  @Input() hiddenSticky = false;
  @Input() loading = false;
  @Input() titleList = "";
  @Input() titleListAfter = "";
  @Input() subTitle = "";
  @Input() templateCheckboxHeader: any; // Định nghĩa thuộc tính templateFromParent
  @Input() templateBottomHeader: any; // Định nghĩa thuộc tính templateFromParent
  @Input() templatefilterElement: HTMLElement; // Định nghĩa thuộc tính templatefilterElement

  @Output() changeData = new EventEmitter();
  @Output() e_click_add = new EventEmitter<boolean>();
  @Output() e_click_print = new EventEmitter<any[]>();
  @Output() e_list_original = new EventEmitter<any[]>();
  @Output() e_click_import = new EventEmitter<boolean>();

  @Output() onPreviousMonth = new EventEmitter<void>();
  @Output() onNextMonth = new EventEmitter<void>();
  @Output() onToday = new EventEmitter<void>();
  @Input() showfilter: boolean = false;
  @Input() filterYear = false;
  @Input() labelAdd = "";
  @Input() labelEmpty = "emptyData";
  @Input() tableChild: { child: TemplateRef<any>; index: number };
  @Input() titleLink = "";
  @Input() btnAdd = {
    label: "",
    disabled: false,
    color: "green",
    bage: 0,
    icon: "",
    loading: false,
    type: "",
  };
  @Input() isBtnPrint: boolean = false;
  @Input("otherElementFooter") otherElementFooter: any = "";
  @Input() btnImport = {
    label: "",
    disabled: false,
    color: "green",
    bage: 0,
    icon: "",
    loading: false,
  };
  @Input() isFilter = false;
  debounceSearch(value: any): void {}
  @ContentChild("templateCustomizeColumn", { static: false })
  template: TemplateRef<any>;
  @ViewChild(MatPaginator, { static: false }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: false }) sort: MatSort;

  isShowSetupCol = false;
  @Input() widthQR = 30;
  @Input() isShowHiddenTypeCurrency = false;
  @ViewChild("myModal") modal: ElementRef;
  keyClassQRcode = "qrcode-";
  @Input() typeFilterDate: "all" | "months" = "all";
  values_total: number[] = [];
  data_auto: any[] = [];
  @Input("data_view") data_view: any = [];
  @Input() dynamicOffset: 240 = 240;
  @Input() key_col_store: string = "";

  readonly CurrencyCode = CurrencyCode;
  readonly CurrencySymbol = CurrencySymbol;
  readonly getImg = this.globals.urlPostImage.get
  public table = {
    loading: 0,
    headerRow: <any>[],
    cols: <any>[],
    data: <any>[],
    valueSearch: "",
    _filter: (value = "") => {
      value = value.trim();
      if (this.isFilter) this.table.data.filter = value;
      // if (this.table.valueSearch != value) {
      this.table.valueSearch = value;
      this.onModelChangeSubject.next(value);
      // }
    },

    _clear: () => {
      this.table.headerRow = [];
      this.table.data = [];
      this.table.data = new MatTableDataSource([]);
    },

    _ini: (data: any) => {
      this.table._clear();
      this.table.data = new MatTableDataSource(data);
      this.table.headerRow = this.table.cols.map((item: any) => item.field);
      this.table.data.filterPredicate = (data: any, field: string): boolean => {
        const dataStr = Object.keys(data)
          .reduce((currentTerm: string, key: string) => {
            return currentTerm + (data as { [key: string]: any })[key] + "◬";
          }, "")
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .toLowerCase();

        const transformedFilter = field
          .trim()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .toLowerCase();
        return dataStr.indexOf(transformedFilter) != -1;
      };
      setTimeout(() => {
        this.table.data.sort = this.sort;
        this.table.data.paginator = this.paginator;
      }, 100);
      this.table.loading = data?.length > 0 ? 1 : 0;
    },
  };
  public loadingMore = false;
  public subscription: Subscription;
  public onModelChangeSubject = new Subject<string>();

  isCheckedJPY = true;
  isCheckedVND = false;
  isCheckedUSD = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["cols"]) {
      this.cols = this.cols.filter((item: any) => {
        if (item.type == "action" && !this.isAction) return false;

        if (
          !(item.company || []).length ||
          item.company.includes(environment.company)
        ) {
          return true;
        }
        return false;
      });

      this.table.cols = this.cols;
    }

    this.params = { ...this.params, ...this.sendParams };

    this.filter.date.start = this.params.date_start
      ? moment(this.params.date_start, "YYYYMMDD").format("DD/MM/YYYY")
      : this.filter.date.start;
    this.filter.date.end = this.params.date_start
      ? moment(this.params.date_end, "YYYYMMDD").format("DD/MM/YYYY")
      : this.filter.date.end;

    if (!this.loadDataSkip) {
      this.table.cols = this.cols;
    }
    this.data = this.extraData(this.data);
    if (changes["data"]) {
      if (this.loadMore) {
        if (this.max_load > 0) {
          this.data_auto = [...this.data_auto, ...this.data];
          const total_current =
            this.data_auto.length + this.table.data.data.length;

          if (total_current >= this.max_load) {
            this.data_view = [...this.table.data.data, ...this.data_auto];
            this.data_auto = [];
            this.max_load = 0;
            this.loadMore = false;
            this.table._ini(this.data_view);
          } else {
            this.loadAuto();
          }
        } else {
          this.data_view = [...this.table.data.data, ...this.data];
          this.loadMore = false;
          this.table._ini(this.data_view);
        }
      } else {
        this.data_view = [...this.data];
        this.data_auto = [];
        this.max_load = 0;
        this.table._ini(this.data_view);
      }

      if (changes["total"]) {
        this.generateValuesTotal();
      }
    }

    this.e_list_original.emit(this.data);

    if (changes["cols"]) {
      const select = this.cols.reduce(
        (r, item) => {
          if (item.controls_type_select == "vat") r.vat = true;
          return r;
        },
        { vat: false }
      );
      // if (select.vat && !(this.data_select.vat || []).length) this.getListVat();
    }
  }

  ngOnInit(): void {
    if (this.titleList)
      this.key_col_store = this.titleList + (document.location.pathname || "");

    this.detectColStorage();
    this.detectParamStorage();
  }

  ngAfterViewInit(): void {}

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }

    if (this.key_col_store) {
      console.log(
        "đ",
        this.table.cols.reduce((r, item) => {
          if (!item.show) return r;
          return [...r, item.field];
        }, [])
      );

      TableUtils.setCol({
        key: this.key_col_store,
        col_field: this.table.cols.reduce((r, item) => {
          if (!item.show) return r;
          return [...r, item.field];
        }, []),
      });

      TableUtils.setParam({
        key: this.key_col_store,
        data: this.params,
      });
    }
  }

  detectColStorage(): void {
    if (!this.key_col_store) return;
    const col = TableUtils.getCol(this.key_col_store);
    if (!col || !col.length) return;

    this.table.cols.forEach((item) => {
      item.show = col.includes(item.field || "") || item.not_detect;
    });
  }

  detectParamStorage(): void {
    if (!this.key_col_store) return;
    const param = TableUtils.getParam(this.key_col_store);
    console.log("da", param);

    if (!param || !Object.values(param).length) return;
    if (
      param.date_end &&
      param.date_storage &&
      DateUtils.isBeforeToDay({ date: param.date_storage })
    ) {
      param.date_end = moment().format("YYYYMMDD");
    }
    this.loadData(param);
  }

  generateValuesTotal() {
    this.values_total = [];
    for (let i = 100; i <= this.total; i += 100) {
      this.values_total.push(Math.min(i, this.total));
    }
    if (this.total > (this.values_total[this.values_total.length - 1] || 0))
      this.values_total.push(this.total);
  }

  isShowCode(col: any): boolean {
    if (col.code == "codeJPY" && !this.isCheckedJPY) return false;
    if (col.code == "codeVND" && !this.isCheckedVND) return false;
    if (col.code == "codeUSD" && !this.isCheckedUSD) return false;
    return true;
  }

  formatDateTime(date: string, start?: string, end?: string): string {
    if (!date) return "--/--/----";
    return moment(date, start || "YYYYMMDDHHmmss").format(
      end || "DD/MM/YYYY HH:mm:ss"
    );
  }

  navigate(item: any, href = "", param: string | number): void {
    if (href)
      this.router.navigate([href], {
        queryParams: {
          id: `${this.globals.crypto.encrypt(item[param])}`,
        },
      });
  }

  keyUpEventFilter(event: KeyboardEvent): void {
    this.table._filter((event.target as HTMLInputElement).value || "");
  }

  formatNumber(num: number) {
    return NumberUtils.formatQuantity(num);
  }

  formatLocalPriceMoney(price: any, code?: string) {
    return NumberUtils.formatPrice({
      price: price,
      code: code || "",
      maximumFractionDigits: 4,
    });
  }
  formatDayOffWeek(day:number):string{
    const found = WeekDays.find(d => d.value === day);
    return found ? found.name : "";
  }
  formatTime(time: string): string {
    if (!time) return "--:--:--";
    return DateUtils.formatDate({
      date: time,
      formatIn: "HHmmss",
      formatOut: "HH:mm:ss",
    });
  }

  changeMoneyTable(
    price: any,
    index: number,
    field: any,
    element: HTMLInputElement
  ): void {
    this.table.cols[index][field] = price;
    element.value = price;
  }

  clickEventOpenFile(file: IFile): void {
    if (!file.file_path) return;
    // window.open(FileUtils.formatLink(file));
    this.componentDynamicService.seenFile(file);
  }

  lowerCase(text: string): string {
    return text.toLocaleLowerCase();
  }

  formatDate(date: string, start?: string, end?: string): string {
    if (!date) return "--/--/----";
    if (date.length >= 8) {
      return moment(date, start || "YYYYMMDD").format(end || "DD/MM/YYYY");
    } else {
      return date;
    }
  }

  viewsInfo = (id: any) => {
    // if (!id) return;
    // this.dialog.open(InfoObjectMainComponent, {
    //   width: "450px",
    //   data: { id: id },
    // });
  };

  params: any = { code: "" };
  loadDataSkip = false;
  loadMore = false;

  max_load: number = 0;

  loadAuto(max?: number): void {
    if (!!max) this.max_load = max;
    this.loadDataAuto();
  }

  loadData = (params: any, loadMore = false) => {
    console.log("ds");

    this.loadDataSkip = true;
    this.loadMore = loadMore;

    let code: string = params.code || "";
    let name: string = params.name || "";
    let keySearch: string = params.keySearch || "";
    let key_search: string = params.key_search || "";

    if (code.startsWith("%") && code.endsWith("%") && code?.length >= 2) {
      code = code.slice(1, code?.length - 1);
    }

    if (name.startsWith("%") && name.endsWith("%") && name?.length >= 2) {
      name = name.slice(1, name?.length - 1);
    }

    if (
      keySearch.startsWith("%") &&
      keySearch.endsWith("%") &&
      keySearch?.length >= 2
    ) {
      keySearch = keySearch.slice(1, keySearch?.length - 1);
    }

    if (
      key_search.startsWith("%") &&
      key_search.endsWith("%") &&
      key_search?.length >= 2
    ) {
      key_search = key_search.slice(1, key_search?.length - 1);
    }

    this.changeData.emit({
      ...params,
      code: code,
      name: name,
      keySearch: keySearch,
      key_search: key_search,
      lastId: !loadMore ? 0 : this.lastId || 0,
      loadMore: loadMore,
    });
  };

  loadDataAuto = () => {
    this.loadDataSkip = true;
    this.loadMore = true;
    let code: string = this.params.code || "";
    let name: string = this.params.name || "";
    let keySearch: string = this.params.keySearch || "";
    let key_search: string = this.params.key_search || "";
    if (code.startsWith("%") && code.endsWith("%") && code?.length >= 2) {
      code = code.slice(1, code?.length - 1);
    }

    if (name.startsWith("%") && name.endsWith("%") && name?.length >= 2) {
      name = name.slice(1, name?.length - 1);
    }

    this.changeData.emit({
      ...this.params,
      code: code,
      name: name,
      keySearch: keySearch,
      key_search: key_search,
      lastId: this.lastId,
      loadMore: true,
    });
  };

  public filter = {
    date: this.date,
    format: (date: any) => {
      date.start = moment(new Date(date.start)).format("YYYYMMDD");
      date.end = moment(new Date(date.end)).format("YYYYMMDD");
      return date;
    },

    dialog: (item: any = {}) => {
      const dialogRef = this.dialog.open(FilterDateComponent, {
        width: "550px",
        data: {
          ...this.filter.date,
          numberFilterDate: this.numberFilterDate,
          filterYear: this.filterYear,
          type: this.typeFilterDate,
        },
      });
      dialogRef
        .afterClosed()
        .pipe(take(1))
        .subscribe((result) => {
          if (result && result.skip) {
            this.filter.date = result.data;
            const date = this.filter.format(this.filter.date);
            this.loadData({
              ...this.params,
              date_start: result.data.start,
              date_end: result.data.end,
              year: moment(result.data.start, "YYYYMMDD").format("YYYY"),
              type_year: moment(result.data.start, "YYYYMMDD").format("YYYY"),
            });
          }
        });
    },
  };

  extraData = (list: any) => {
    for (let i = 0; i < list?.length; i++) {
      const item = list[i];
      for (let y = 0; y < this.cols?.length; y++) {
        const col = this.cols[y];
        switch (col.type) {
          // case "date":
          //   if( !(item[col.field] || '').includes('/')) {
          //     item[col.field] = item[col.field] ? moment(item[col.field], "YYYYMMDD").format("DD/MM/YYYY") : "--/--/----";
          //   }

          //     break;
          // case "datetime":
          //   if(!(item[col.field] || '').includes('/')){
          //     item[col.field] = item[col.field]
          //     ? moment(item[col.field], "YYYYMMDDHHmmss").format(
          //         "DD/MM/YYYY hh:mm:ss"
          //     )
          //     : "--/--/----";
          //   }

          //     break;
          default:
            break;
        }
      }
    }

    return list;
  };

  excel = {
    cols: [],
    data: <any>[],
    export: () => {
      this.excel.cols =
        this.excelCols && this.excelCols?.length > 0
          ? this.excelCols
          : this.table.cols;

      const excelFileName =
        (environment.company || "") +
        "_" +
        this._translate.instant(this.titleList) +
        (this.hinNameExcel ? "_" + this.hinNameExcel : "");
      const field_date: any[] = this.table.cols.filter((item: any) => {
        return (
          item.type == "date" || item.type == "datetime" || item.type == "time"
        );
      });
      let dt: any = [];

      dt = JSON.parse(JSON.stringify(this.table.data._renderData._value));
      dt = dt.map((item: any) => {
        {
          field_date.forEach((f: any) => {
            if (f.type == "time") {
              item[f.field] = !item[f.field]
                ? ""
                : this.formatTime(item[f.field]);
            } else if (f.type == "date") {
              item[f.field] = !item[f.field]
                ? ""
                : this.formatDate(item[f.field], "YYYYMMDD", "YYYY/MM/DD");
            } else {
              item[f.field] = !item[f.field]
                ? ""
                : this.formatDateTime(
                    item[f.field],
                    "YYYYMMDDHHmmss",
                    "YYYY/MM/DD HH:mm:ss"
                  );
            }
          });
          return item;
        }
      });
      let col: any = [];
      col = col.concat(Array.from(this.excel.cols));
      col = col
        .filter((c: any) => {
          return c.field != "checkbox";
        })
        .map((item: any) => {
          return {
            ...item,
            title:
              this._translate.instant(item.title) +
              (!item.hinTitle
                ? ""
                : ` (${this._translate.instant(item.hinTitle)})`),
            show:
              !item.show ||
              (this.isShowHiddenTypeCurrency && !this.isShowCode(item))
                ? false
                : true,
          };
        });

      this.ExcelService.ini(col, dt, excelFileName);
    },
  };

  QRCodeDownload = (item: any, col: any) => {
    const checkElement: any = document.querySelector(
      "." + this.keyClassQRcode + (item[col.qr_id] || item[col.field]) + " img"
    );
    if (checkElement) {
      const url = {
        href: checkElement.src,
        name:
          (item[col.qr_name] ? item[col.qr_name] + "_" : "") + item[col.field],
      };
      const a = document.createElement("a");
      a.setAttribute("href", url.href);
      a.setAttribute("download", url.name);
      a.setAttribute("target", "_blank");
      a.click();
    } else {
      this.alertActionService.error("errorDownloadQRcode");
    }
  };

  openModal(code: string, name: string): void {
    this.componentDynamicService.showQr(code, name);
  }

  closeModal(): void {
    this.renderer.setStyle(this.modal.nativeElement, "display", "none");
  }

  clickCloseQR(element: HTMLElement): void {
    // const e = document.querySelector('modal-seen-qr');
    // if(!e) return;
    element.style.display = "none";
    document.body.removeChild(element as Node);
  }

  clickOpenWindowLinkTitle(): void {
    const href = document.location.origin + this.titleLink;
    window.open(href, "_blank");
  }

  data_select: { [key: string]: IInputSelectData[] } = {
    vat: [],
  };

  showTemplatefilter(): void {
    this.templatefilterElement.style.display =
      this.templatefilterElement.style.display === "none" ? "block" : "none";
  }

  // // Hàm để hiển thị tháng/năm
  // viewDate: Date = new Date();

  // getDisplayMonthYear(): string {
  //   return moment(this.viewDate).format("MM - YYYY");
  // }

  // onPreviousMonthClick() {
  //   this.viewDate = new Date(
  //     this.viewDate.setMonth(this.viewDate.getMonth() - 1)
  //   );
  //   this.onPreviousMonth.emit();
  // }

  // onNextMonthClick() {
  //   this.viewDate = new Date(
  //     this.viewDate.setMonth(this.viewDate.getMonth() + 1)
  //   );
  //   this.onNextMonth.emit();
  // }

  // onTodayClick() {
  //   this.viewDate = new Date();
  //   this.onToday.emit();
  // }
}
