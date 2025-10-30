import {
  Component,
  Input,
  OnDestroy,
  OnInit,
  Output,
  EventEmitter,
  SimpleChanges,
  OnChanges,
} from "@angular/core";
import { Observable, Subscription, of } from "rxjs";
import { debounceTime, finalize, switchMap, take } from "rxjs/operators";
import { Subject } from "rxjs";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { FormControl, Validators } from "@angular/forms";
import { ComponentDynamicService } from "~/component/component-dynamic";
import { ApiPermissionService } from "~/services/api/permission/api/api.service";

@Component({
  selector: "component-search-object-api",
  templateUrl: "./search-object-api.component.html",
  styleUrls: ["./search-object-api.component.scss"],
})
export class SearchObjectApiComponent implements OnInit, OnDestroy, OnChanges {
  constructor(
    public globals: globals,
    private alertActionService: AlertActionService,
    private componentDynamicService: ComponentDynamicService
  ) {}

  @Input("input") object = new FormControl("");
  @Input() isRemoveValue = false;
  @Input() placeholder = "";
  @Input() disabled = false;
  @Input() label = "customer";
  @Input() code = "";
  @Input() name = "";
  @Input() isOutline = true;
  @Input() type: "customer" | "supplier" = "customer";
  @Input() validator: Object = {};
  @Input() marginBottom = 0;
  @Output() e_output = new EventEmitter<{ object: string } | {}>();
  @Input() first_value = "";
  @Input() e_focusout = new EventEmitter<boolean>();
  @Input() value_revert$ = new Observable();
  dataList: { object: string }[] = [];
  loading = false;

  public $closeLoading = new Subject<boolean>();
  private subs = new Subscription();

  itemSelected: any;
  isFocus = false;
  isCalled = false;
  valueSearch = "";
  $keySearch = new Subject<string>();
  search = "";
  @Input() group_id: number = 0;

  ngOnChanges(changes: SimpleChanges): void {
    if (this.isFocus) return;
    if (changes["code"] || changes["name"]) {
      this.search = (this.code || "") + (this.name ? ` / ${this.name}` : "");
    }
    if (changes["first_value"]) {
      this.search = this.first_value;
    }
  }

  ngOnInit(): void {
    this.onCloseLoading();
    this.getList("");
    this.subs.add(
      this.value_revert$.subscribe((value: any) => {
        this.search = value;
      })
    );

    this.validator = {
      required: this.object.hasValidator(Validators.required) == true,
    };
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  focusout(): void {
    this.isFocus = false;
    this.e_focusout.emit(true);
  }

  viewsInfo = (id: number) => {
    this.componentDynamicService.showInfoObject(id);
  };

  detectKeyEnter(e: Event): void {
    e.preventDefault();
  }

  clickSelectOption(data: { object: string }): void {
    this.e_output.emit(data);
    this.object.setValue(data);
    if (this.isRemoveValue) this.search = "";
  }

  //========================OBSERVABLE FUNCTION========================
  onChangeValueSearch(keySearch: string): void {
    if (!keySearch) this.e_output.emit({});
    this.object.setValue(0);
    this.getList(keySearch);
  }

  onCloseLoading(): void {
    this.subs.add(
      this.$closeLoading
        .pipe(
          switchMap((value) => of(value)),
          debounceTime(1500)
        )
        .subscribe(() => {
          this.loading = false;
        })
    );
  }
  //===========================API FUNCTION===========================
  getList(keySearch: string) {
    this.loading = true;
    this.isCalled = true;
    const sendParams = {
      lastId: this.globals.lastIdDefault,
      key_search: `%${keySearch ? keySearch.trim() : ""}%`,
      group_id: this.group_id || 0,
    };
    ApiPermissionService.get_list_object$(sendParams, this.alertActionService)
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
          this.$closeLoading.next(true);
        })
      )
      .subscribe((res) => {
        this.dataList = res.data;
      });
  }
}
