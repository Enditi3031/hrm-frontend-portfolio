import { ComponentDynamicService } from '~/component/component-dynamic/component-dynamic.service';
import { Subject, Subscription } from "rxjs";
import {
  Component,
  OnInit,
  Input,
  OnChanges,
  SimpleChanges,
  OnDestroy,
  ElementRef,
  ViewChild,
  AfterViewInit,
  Output,
  EventEmitter,
} from "@angular/core";
import { FormControl, Validators } from "@angular/forms";
import * as moment from "moment";
import { NumberUtils } from "~/utils";
import { AlertActionService } from "../alert/alert-action/alert-action.service";
import { debounceTime } from "rxjs/operators";
import { CurrencyCode } from "~/utils";
import { IFile, IInputSelectData } from "~/services/api";
import { globals } from "~/common-globals";
import { MatDatepicker } from '@angular/material/datepicker';
import { Moment } from "moment";
import { DateAdapter } from 'angular-calendar';
import { MAT_MOMENT_DATE_ADAPTER_OPTIONS, MomentDateAdapter } from '@angular/material-moment-adapter';
import { MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';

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
  selector: "component-input",
  templateUrl: "./input.component.html",
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE, MAT_MOMENT_DATE_ADAPTER_OPTIONS],
    },
    { provide: MAT_DATE_FORMATS, useValue: MY_FORMATS },

  ]
})
export class InputComponent
  implements OnInit, OnChanges, OnDestroy, AfterViewInit {
  constructor(
    private alertActionService: AlertActionService,
    private globals: globals,
    private componentDynamicService: ComponentDynamicService
  ) { }

  @ViewChild("searchInputElement") searchInputElement: ElementRef;

  @Input("input") object = new FormControl();
  @Input() type = "text";
  @Input() file: IFile;
  @Input() dataList: IInputSelectData[] = [];
  @Input() checked = false;
  @Input() label = "";
  @Input() hinLabel = "";
  @Input() placeholder = "";
  @Input() icon = "";
  @Input() descriptionLeft = "";
  @Input() descriptionRight = "";
  @Input() minDate = "";
  @Input() maxDate = "";
  @Input() minMonth = "";
  @Input() maxMonth = "";
  @Input() icon_suffix = "";
  @Input() local = "jp-JP";
  @Input() code: CurrencyCode = CurrencyCode.jpy;
  @Input() color = "primary";
  @Input() disabled = false;
  @Input() hin = "";
  @Input() id = "";
  @Input() symbol = "";
  @Input() symbolLeft = "";
  @Input() value: any = "";
  @Input() maximumFractionDigits = 4;
  @Input() textareaRows = 3;
  value_input_detected = "";
  @Input() currencyForm: {
    value: number;
    symbol: string;
    code: string;
  } | null = null;
  @Input() class = "";
  key_board_date = "";
  key_board_monthYear = "";
  @Input() isOutline = true;
  @Input() tooltipLabel = false;
  @Input() focus_input = false;
  @Input() isEventEnter = false;
  @Output() pressEnter = new EventEmitter();
  @Input() labelCodeAuto = "";
  public time = "";
  isFocus = false;

  @Input() messageError = "messageRequired";
  @Input() contentError = "";

  @Output() eventFocus = new EventEmitter();
  @Output() e_change_value = new EventEmitter();
  @Output() e_change_debounce = new EventEmitter();

  @Output() e_click_icon = new EventEmitter();

  @Input() isTranslate = false;
  @Input() qr = false;
  @Output() e_data_scan = new EventEmitter<any>();
  @Input() isMaximumFractionDigits = false;

  // Thêm thuộc tính cho datetime
  public datetimeValue: string = "";  // Giá trị hiển thị cho input datetime-local (YYYY-MM-DDTHH:mm)
  @Input() minDatetime: string = "";  // Min datetime (YYYY-MM-DDTHH:mm)
  @Input() maxDatetime: string = "";  // Max datetime (YYYY-MM-DDTHH:mm)

  maxYear = new FormControl
  /*
   *   @Input object: có 2 trường hợp
   *   1: object là FormControl
   *   2: object là { value :'', validators: []}
   *   @Input type: string
   *   Loại input mặc định text
   *   @Input DataList: any
   *   dataList = [{name: '', value: ''}]
   */
  public date: any = null;
  public monthYear: any = null;
  public year = moment();
  public min: any = null;
  public max: any = null;
  public hidePassword = false;
  public formatter = new Intl.NumberFormat("vi-VN", {});
  validator: any = { required: false };

  subs = new Subscription();

  ngOnChanges(changes: SimpleChanges): void {
    if(this.type=='currency' && this.isMaximumFractionDigits) {
      this.maximumFractionDigits= NumberUtils.moneyMaximumFractionDigits(this.code);
    }

    if (changes["value"]) {
      this.e_change_value.emit(this.value);
    }

    if (changes["checked"]) {
      this.object.setValue(this.checked);
    }

    if (
      changes["disabled"] &&
      !["quantity", "currency", "date", "monthYear", "year", "datetime"].includes(this.type)  // Thêm "datetime"
    ) {
      this.disabled ? this.object.disable() : this.object.enable();
    }

    if (changes["disabled"]) {
      this.disabled
        ? (this.class += " bg-light")
        : (this.class = this.class.replace(" bg-light", ""));
    }

    if (changes["type"] || changes["value"] || changes["code"]) {
      if (
        this.type == "currency" ||
        this.type == "quantity" ||
        (changes["code"] && !changes["code"].firstChange)
      ) {
        this.value_input_detected = NumberUtils.formatPrice({
          price: this.value || this.object.value || 0,
          code: this.code,
          maximumFractionDigits: this.maximumFractionDigits,
        });
        this.e_change_value.emit(this.value || this.object.value || 0);
      }

      if (this.type == "date") {
        this.date = moment(this.value, "YYYYMMDD").toDate();
      }

      if (this.type == "monthYear") {
        this.date = moment(this.value, "YYYYMM").toDate();
      }

      // Thêm xử lý cho datetime: Parse từ YYYYMMDDHHMMSS thành YYYY-MM-DDTHH:mm để hiển thị
      if (this.type == "datetime") {
        this.datetimeValue = this.object.value ? moment(this.object.value, "YYYYMMDDHHmmss").format("YYYY-MM-DDTHH:mm") : "";
      }

      if (
        this.type != "date" &&
        this.type != "monthYear" &&
        this.type != "year" &&
        this.type != "quantity" &&
        this.type != "currency" &&
        this.type != "datetime" &&  // Thêm datetime
        changes["value"]
      ) {
        this.object.setValue(this.value);
      }

    }

    if (this.focus_input == true && this.searchInputElement) {
      this.searchInputElement.nativeElement.focus();
    }
  }

  ngOnInit() {
    this.validator = {
      required: this.object?.hasValidator(Validators.required) || false,
    };
    this.detect();
    if (this.object && this.object.disabled) this.disabled = true;

    this.detectInputDate();
    this.enterSubject.pipe(debounceTime(this.debounceTimeMs)).subscribe((e) => {
      this.pressEnter.emit(true);
    });

    if (this.type == "time") {
    }

    if (this.object) this.subs.add(this.object.valueChanges.pipe(debounceTime(500)).subscribe(() => {
      this.e_change_debounce.emit(true)
    }))
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
    this.enterSubject.complete();
  }

  ngAfterViewInit(): void {
    if (this.focus_input == true && this.searchInputElement) {
      this.searchInputElement.nativeElement.focus();
    }
  }

  detectInputDate(): void {
    // Kiểm tra nếu type là "date" hoặc "monthYear" hoặc "datetime"
    if (this.type !== "date" && this.type !== "monthYear" && this.type !== "year" && this.type !== "datetime") return;

    if (this.object.value == "Invalid date") {
      this.object.setValue("");
    }

    this.subs.add(
      this.object.valueChanges.subscribe((value) => {
        // Kiểm tra nếu là "Invalid date" đối với date/datetime
        let isInvalid = value == "Invalid date";
        if (this.type == "monthYear" && !moment(value, "YYYYMM", true).isValid()) {
          isInvalid = true;
        } else if (this.type == "year" && !moment(value, "YYYY", true).isValid()) {
          isInvalid = true;
        } else if (this.type == "datetime" && !moment(value, "YYYYMMDDHHmmss", true).isValid()) {
          isInvalid = true;
        }
        if (isInvalid) {
          this.object.setValue("");
        }
      })
    );
  }


  detect(): void {
    switch (this.type) {
      case "email":
        this.object.setValidators(
          Validators.pattern(
            /^([\w-]+(?:\.[\w-]+)*)@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$/i
          )
        );
        break;

      case "phone":
        this.object.setValidators(Validators.pattern(/[0-9\+\-\ ]/));
        break;

      case "time":
        this.time =
          this.object.value != null
            ? moment(this.object.value, "HHmm").format("HH:mm")
            : "";
        break;

      case "date":
        this.placeholder = this.placeholder ? this.placeholder : "../../....";

        this.max = this.maxDate
          ? moment(this.maxDate, "YYYYMMDD").toDate()
          : null;
        this.min = this.minDate
          ? moment(this.minDate, "YYYYMMDD").toDate()
          : null;
        this.date =
          this.object.value != null
            ? moment(this.object.value, "YYYYMMDD").toDate()
            : null;
        let value = "";
        if (this.date !== null) {
          value = moment(this.date, "DD/MM/YYYY").format("YYYYMMDD");
        }
        //  console.log(this.min);
        //   console.log(moment(value, 'YYYYMMDD'));

        if (
          this.min &&
          moment(this.min)
            .startOf("day")
            .isAfter(moment(value, "YYYYMMDD").startOf("day"))
        ) {
          value = "";
          this.alertActionService.warn(
            "",
            "pleaseDateHigher",
            moment(this.min).format("DD/MM/YYYY")
          );
        } else if (
          this.max &&
          moment(this.max)
            .startOf("day")
            .isBefore(moment(value, "YYYYMMDD").startOf("day"))
        ) {
          value = "";
          this.alertActionService.warn(
            "",
            "pleaseDateLower",
            moment(this.max).format("DD/MM/YYYY")
          );
        }
        this.object.setValue(value);
        break;

      // Thêm case cho datetime: Format thành YYYYMMDDHHMMSS, kiểm tra min/max
      case "datetime":
        this.placeholder = this.placeholder ? this.placeholder : "dd/mm/yyyy hh:mm";

        this.max = this.maxDatetime
          ? moment(this.maxDatetime, "YYYY-MM-DDTHH:mm").toDate()
          : null;
        this.min = this.minDatetime
          ? moment(this.minDatetime, "YYYY-MM-DDTHH:mm").toDate()
          : null;

        // Parse giá trị hiện tại từ FormControl (YYYYMMDDHHMMSS) thành Date để kiểm tra
        const currentDatetimeValue = this.object.value ? moment(this.object.value, "YYYYMMDDHHmmss").toDate() : null;
        
        let datetimeFormattedValue = "";
        if (currentDatetimeValue !== null) {
          // Format thành YYYYMMDDHHMMSS (giây = 00 nếu không có)
          datetimeFormattedValue = moment(currentDatetimeValue).format("YYYYMMDDHHmm00");
          // Cập nhật hiển thị cho input
          this.datetimeValue = moment(currentDatetimeValue).format("YYYY-MM-DDTHH:mm");
        }

        // Kiểm tra min/max tương tự date
        if (
          this.min &&
          moment(this.min).isAfter(moment(datetimeFormattedValue, "YYYYMMDDHHmmss"))
        ) {
          datetimeFormattedValue = "";
          this.datetimeValue = "";
          this.alertActionService.warn(
            "",
            "pleaseDateHigher",
            moment(this.min).format("DD/MM/YYYY HH:mm")
          );
        } else if (
          this.max &&
          moment(this.max).isBefore(moment(datetimeFormattedValue, "YYYYMMDDHHmmss"))
        ) {
          datetimeFormattedValue = "";
          this.datetimeValue = "";
          this.alertActionService.warn(
            "",
            "pleaseDateLower",
            moment(this.max).format("DD/MM/YYYY HH:mm")
          );
        }
        this.object.setValue(datetimeFormattedValue);
        break;

      case "monthYear":
        this.placeholder = this.placeholder ? this.placeholder : "../....";

        this.max = this.maxMonth
          ? moment(this.maxMonth, "YYYYMM").toDate()
          : null;
        this.min = this.minMonth
          ? moment(this.minMonth, "YYYYMM").toDate()
          : null;
        this.monthYear =
          this.object.value != null
            ? moment(this.object.value, "YYYYMM").toDate()
            : null;
        let monthYearValue = "";
        if (this.monthYear !== null) {
          monthYearValue = moment(this.monthYear, "MM/YYYY").format("YYYYMM");
        }

        if (
          this.min &&
          moment(this.min)
            .startOf("month")
            .isAfter(moment(monthYearValue, "YYYYMM").startOf("month"))
        ) {
          monthYearValue = "";
          this.alertActionService.warn(
            "",
            "pleaseMonthYearHigher",
            moment(this.min).format("MM/YYYY")
          );
        } else if (
          this.max &&
          moment(this.max)
            .startOf("month")
            .isBefore(moment(monthYearValue, "YYYYMM").startOf("month"))
        ) {
          monthYearValue = "";
          this.alertActionService.warn(
            "",
            "pleaseMonthYearLower",
            moment(this.max).format("MM/YYYY")
          );
        }
        this.object.setValue(monthYearValue);
        break;
      case "number":
        this.value = this.object.value
          ? this.object.value.toLocaleString(this.local)
          : "";
        break;

      case "currency":
        this.detectLocal();
        break;

      default:
        break;
    }
  }

  detectLocal(): void {
    switch (this.code) {
      case "VND":
        this.local = "vi-VN";
        break;
      case "USD":
        this.local = "en-US";
        break;
      case "JPY":
        this.local = "ja-JP";
        break;
      default:
        this.local = "vi-VN";
        break;
    }
  }

  focusInput(e: Event): void {
    const element = e.target as HTMLInputElement;
    if (+element.value == 0) element.select();
    this.focusIn();
  }

  keyUpInputDate(event: any): void {
    if (this.type === "date") {
      this.key_board_date = moment(
        (event.target as HTMLInputElement).value,
        "DD/MM/YYYY"
      ).format("DD/MM/YYYY");
    } else if (this.type === "monthYear") {
      this.key_board_monthYear = moment(
        (event.target as HTMLInputElement).value,
        "MM/YYYY"
      ).format("MM/YYYY");
    }


  }

  focusoutInputDate(): void {
    if (this.type === "date") {
      if (!this.key_board_date || this.key_board_date == "Invalid date") return;
      this.date = moment(this.key_board_date, "DD/MM/YYYY").toDate();
    } else if (this.type === "monthYear") {
      if (!this.key_board_monthYear || this.key_board_monthYear == "Invalid month/year") return;
      this.monthYear = moment(this.key_board_monthYear, "MM/YYYY").toDate();
    }
  }

  changeDate = (event: string, type = "change") => {
    let value: any = "";
    if (this.type === "date") {
      if (this.key_board_date && this.key_board_date != "Invalid date") {
        event = this.key_board_date;
        this.key_board_date = "";
      }

      switch (type) {
        case "change":
          this.date = event != null ? moment(event, "DD/MM/YYYY").toDate() : null;
          value = event != null ? moment(event, "DD/MM/YYYY").format("YYYYMMDD") : null;
          break;
        case "input":
          break;
        default:
          break;
      }
    } else if (this.type === "monthYear") {
      if (this.key_board_monthYear && this.key_board_monthYear != "Invalid month/year") {
        event = this.key_board_monthYear;
        this.key_board_monthYear = "";
      }

      switch (type) {
        case "change":
          this.monthYear = event != null ? moment(event, "MM/YYYY").toDate() : null;
          value = event != null ? moment(event, "MM/YYYY").format("YYYYMM") : null;
          break;
        case "input":
          break;
        default:
          break;
      }
    }
    else if (this.type === "year") {
      if (this.key_board_monthYear && this.key_board_monthYear != "Invalid year") {
        event = this.key_board_monthYear;
        this.key_board_monthYear = "";
      }

      switch (type) {
        case "change":
          this.monthYear = event != null ? moment(event, "YYYY").toDate() : null;
          value = event != null ? moment(event, "YYYY").format("YYYY") : null;
          break;
        case "input":
          break;
        default:
          break;
      }
    }
    this.object.setValue(value);
    this.detect();
  };

  // Thêm hàm xử lý thay đổi datetime
  changeDatetime(event: any): void {
    const target = event.target as HTMLInputElement;
    const inputValue = target.value;  // YYYY-MM-DDTHH:mm
    if (!inputValue) {
      this.object.setValue("");
      this.datetimeValue = "";
      return;
    }

    // Parse và format thành YYYYMMDDHHMMSS (giây = 00)
    const datetimeMoment = moment(inputValue, "YYYY-MM-DDTHH:mm");
    if (!datetimeMoment.isValid()) {
      this.alertActionService.warn("", "Lỗi format ngày giờ, vui lòng kiểm tra lại.");
      target.value = "";  // Clear input nếu invalid
      return;
    }

    const formattedValue = datetimeMoment.format("YYYYMMDDHHmm00");  // Thêm giây = 00
    this.object.setValue(formattedValue);
    this.datetimeValue = inputValue;  // Giữ hiển thị
    this.e_change_value.emit(formattedValue);
  }

  changeValue(value: string | number): void {
    this.value = value;
    this.e_change_value.emit(this.value);
    this.object.setValue(value);
  }

  changeMoney(num: number): void {
    this.value = num;
    this.object.setValue(num);
    this.e_change_value.emit(this.value);
  }

  randomPassword(): void {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()<>?{}[]";
    let value = "";
    for (let x = 0; x < 8; x++) {
      const i = Math.floor(Math.random() * chars.length);
      value += chars.charAt(i);
    }
    this.object.setValue(value);
  }

  formatPrice(value: number, code: string): string {
    return (
      NumberUtils.formatPrice({
        price: value || 0,
        code: code,
        maximumFractionDigits: this.maximumFractionDigits,
      }) || "0"
    );
  }


  isValidKeydownNumber(event: KeyboardEvent): boolean {
    return (
      (!isNaN(Number(event.key)) && event.key != "-") ||
      this.isBackSpaceAndMovePressButton(event.key) ||
      event.ctrlKey ||
      event.metaKey
    );
  }

  isBackSpaceAndMovePressButton(key: string): boolean {
    if (key == "Backspace" || key == "ArrowRight" || key == "ArrowLeft")
      return true;
    return false;
  }

  isMoveKey(event: KeyboardEvent): boolean {
    return event.key === "ArrowRight" || event.key === "ArrowLeft";
  }

  private enterSubject = new Subject<string>();
  private readonly debounceTimeMs = 120; // Set the debounce time (in milliseconds)
  onPressEnter = () => {
    if (this.isEventEnter == true) {
      this.enterSubject.next();
    }
  };

  focusIn = () => {
    this.isFocus = true;
    this.eventFocus.emit(true);
  };

  focusOut = () => {
    this.isFocus = false;
    this.eventFocus.emit(false);
  };

  changeDataScan(value: any): void {
    this.e_data_scan.emit(value);
  }

  changeTime(e: Event): void {
    this.object.setValue((e.target as HTMLInputElement).value.replace(":", ""));
  }

  focusDateTime(e: Element, focus: boolean): void {
    if (focus && !this.class.includes("mat-focused")) {
      this.class += " mat-focused";
      return;
    }
    this.class = this.class.replace(" mat-focused", "");
  }

  focusInputTime(focus: boolean): void {
    if (focus) return;
    const pattern = /^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/;
    if (!pattern.test(this.time)) {
      this.time = "00:00";
    }
    const v = this.time.replace(":", "");
    this.object.setValue(v);
  }

  clickOpenFile(): void {
    if (!this.file) return;
    this.componentDynamicService.seenFile(this.file);
  }

  chosenYearHandler = (
    normalizedYear: moment.Moment,
    datepicker: MatDatepicker<Moment>
  ) => {
    this.year = normalizedYear;

    this.object.setValue(+ moment(normalizedYear).format('YYYY'));


    datepicker.close();
  };

}