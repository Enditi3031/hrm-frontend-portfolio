import { AlertActionService } from "./../../alert/alert-action/alert-action.service";
import { globals } from "./../../../common-globals";
import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from "@angular/core";
import { Observable, Subject, Subscription, of } from "rxjs";
import { debounceTime, finalize, switchMap, take } from "rxjs/operators";
import { Hrm_StaffService, IStaff } from "~/services/api/hrm";
import { FormControl, Validators } from "@angular/forms";

@Component({
  selector: "component-search-personnel",
  templateUrl: "./search-personnel.component.html",
})
export class SearchPersonnelComponent implements OnInit, OnChanges, OnDestroy {
  constructor(
    private globals: globals,
    private alertActionService: AlertActionService
  ) {}
  @Input("input") object = new FormControl("");
  @Input() disabled = false;
  @Input() placeholder = "";
  @Input() label = "staffCode";
  @Input() code = "";
  @Input() name = "";
  @Input() isRemoveValue = false;
  @Output() e_output = new EventEmitter<any>();
  @Output() e_change_key = new EventEmitter<any>();
  @Input() outline = true;
  @Input() validator: any = {};
  @Input() departmentId: number = 0;
  @Input() positionId: number = 0;
  @Input() teamId: number = 0;
  @Input() start_date: string = "";
  @Input() end_date: string = "";
  @ViewChild("viewChild") viewChild!: ElementRef<HTMLInputElement>;
  @Input() focus$ = new Observable();

  // Thêm input để nhận thông tin nhân viên ban đầu
  @Input() initialStaffInfo: any;

  public flagLoading = true;
  data_list: IStaff[] = [];
  search = "";
  $keySearch = new Subject<string>();
  $closeLoading = new Subject<boolean>();
  private subs = new Subscription();
  isCalled = false;

  isScanQr = false;
  isAutoComplete = true;

  isWaitingQr = false;

  isFocus = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (this.isFocus) return;

    // Xử lý khi initialStaffInfo thay đổi
    if (
      changes["initialStaffInfo"] &&
      changes["initialStaffInfo"].currentValue
    ) {
      const staffInfo = changes["initialStaffInfo"].currentValue;

      if (staffInfo.name && staffInfo.id) {
        this.search = staffInfo.name;
        // Set giá trị cho FormControl
        this.object.setValue(staffInfo.id);
      }
    }

    if (changes["code"] || changes["name"]) {
      this.search = this.name || "";
    }
  }

  ngOnInit(): void {
    // Xử lý dữ liệu ban đầu nếu có
    if (this.initialStaffInfo && this.initialStaffInfo.name) {
      this.search = this.initialStaffInfo.name;
      this.object.setValue(this.initialStaffInfo.id);
    }

    this.onCloseLoading();
    this.validator = {
      required: this.object.hasValidator(Validators.required) == true,
    };
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  selectPersonnel(data: IStaff): void {
    this.object.setValue(data.id);
    this.e_output.emit(data);
    if (this.isRemoveValue) this.search = "";
  }

  onChangeValueSearch(keySearch: string): void {
    this.e_change_key.emit(keySearch);
    this.getList(keySearch);
  }

  onCloseLoading(): void {
    this.subs.add(
      this.$closeLoading
        .pipe(
          switchMap((value) => of(value)),
          debounceTime(1000)
        )
        .subscribe(() => {
          this.flagLoading = false;
        })
    );
    this.subs.add(
      this.focus$.subscribe(() => {
        if (!this.viewChild) return;
        this.viewChild.nativeElement.focus();
      })
    );
  }

  getList(key: string) {
    this.flagLoading = true;
    this.isCalled = true;
    Hrm_StaffService.get_list$(
      {
        lastId: this.globals.lastIdDefault,
        keySearch: key,
        start_date: this.start_date,
        end_date: this.end_date,
      },
      this.alertActionService
    )
      .pipe(
        take(1),
        finalize(() => {
          this.$closeLoading.next(true);
        })
      )
      .subscribe((res) => {
        this.data_list = res.data;
      });
  }

  scanQR(code: string): void {
    if (this.isScanQr) return;
    this.isScanQr = true;
    this.isAutoComplete = false;

    Hrm_StaffService.get_list$(
      {
        lastId: this.globals.lastIdDefault,
        keySearch: code,
        start_date: "",
        end_date: "",
      },
      this.alertActionService
    )
      .pipe(
        take(1),
        finalize(() => {
          this.$closeLoading.next(true);
        })
      )
      .subscribe((res) => {
        this.data_list = res.data;
        if (!res.data[0]) {
          this.alertActionService.warn("", "notFound");
          return;
        }
        if (res.data.length == 1) {
          this.search = `${res.data[0].code} / ${res.data[0].name}`;
          this.e_output.emit(res.data[0]);
          this.object.setValue(res.data[0].id);
        }
        if (this.isRemoveValue) this.search = "";
      });
  }
}
