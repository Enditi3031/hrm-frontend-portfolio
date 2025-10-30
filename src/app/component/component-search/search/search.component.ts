import {
  Component,
  Input,
  OnInit,
  Output,
  EventEmitter,
  SimpleChanges,
  ElementRef,
  ViewChild,
} from "@angular/core";
import { Observable, Subscription, of, timer } from "rxjs";
import { debounceTime, finalize, switchMap, take } from "rxjs/operators";
import { Subject } from "rxjs";
import { FormControl, Validators } from "@angular/forms";
import { IDataSearch, SearchStrategy, TypeSearch } from "./search.types";
import { SearchRegistryService } from "./search.service";
import { MatAutocompleteTrigger } from "@angular/material/autocomplete";
import { AlertActionService } from "~/component/alert";

@Component({
  selector: "app-search",
  templateUrl: "./search.component.html",
  styleUrls: ["./search.component.scss"],
})
export class SearchComponent implements OnInit {
  constructor(
    private registry: SearchRegistryService,
    private alertActionService: AlertActionService
  ) {}

  @ViewChild("viewChild") viewChild!: ElementRef<HTMLInputElement>;
  @ViewChild(MatAutocompleteTrigger)
  autocompleteTrigger: MatAutocompleteTrigger;
  @Input() isGetFirst:boolean =false;
  @Input("input") object = new FormControl('');
  @Input() type: TypeSearch = "" as TypeSearch;
  @Input() param = {};
  @Input() disabled = false;
  @Input() placeholder = "";
  @Input() label = "";
  @Input() code = "";
  @Input() name = "";
  @Input() fontSize = '15px';

  @Input() isRemoveValue = false;
  @Output() e_output = new EventEmitter<any>();
  @Output() e_change_key = new EventEmitter<any>();
  @Input() outline = true;
  @Input() validator: any = {};

  @Input() focus$ = new Observable();

  public flagLoading = true;
  data_list: IDataSearch<any>[] = [];
  search = "";
  $keySearch = new Subject<string>();
  $closeLoading = new Subject<boolean>();
  private subs = new Subscription();
  isCalled = false;

  isScanQr = false;
  isAutoComplete = true;

  isWaitingQr = false;

  isFocus = false;
  private strategy: SearchStrategy;

  isWaitSelect: boolean = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (this.isFocus) return;
    if (changes["code"] || changes["name"]) {
      this.search = this.name || "";
    }
  }

  ngOnInit(): void {
    this.onCloseLoading();
    this.strategy = this.registry.getStrategy(this.type);

    this.validator = {
      required: this.object.hasValidator(Validators.required) == true,
    };

    if(this.isGetFirst) this.getList('');

  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  selectPersonnel(data: IDataSearch<any>): void {
    this.isWaitSelect = true;
    this.search = data.name || "";
    this.object.setValue(data.value);
    this.e_output.emit(data);
    if (this.isRemoveValue) this.search = "";
    timer(600)
      .pipe(take(1))
      .subscribe(() => {
        this.isWaitSelect = false
        if (this.isRemoveValue) this.search = "";
      });

      timer(6000)
      .pipe(take(1))
      .subscribe(() => {
        console.log('d', this.search);
        
      });
  }

  onChangeValueSearch(keySearch: string): void {
    if (this.isWaitSelect) return;
    if (!keySearch) {
      this.object.setValue(0);
      this.e_output.emit({ name: keySearch });
    }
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

  onOptionSelected(event: any) {
    const selected = this.data_list.find((x) => x.value === event.option.value);
    if (selected) {
      this.selectPersonnel(selected);
    }
  }

  displayFn = (id: any) => {
    const found = this.data_list.find((x) => x.value === id);
    console.log("fount", found);
    return found.name || "";
  };

  getList(key: string) {
    this.flagLoading = true;
    this.isCalled = true;
    this.strategy
      .search(key,this.param)
      .pipe(
        take(1),
        finalize(() => {
          this.$closeLoading.next(true);
        })
      )
      .subscribe((res) => {
        this.data_list = this.strategy.formatResult(res.data);
      });
  }

  scanQR(code: string): void {
    if (this.isScanQr) return;
    this.isScanQr = true;
    this.isAutoComplete = false;
    this.strategy
      .search(code)
      .pipe(
        take(1),
        finalize(() => {
          this.$closeLoading.next(true);
        })
      )
      .subscribe((res) => {
        this.data_list = this.strategy.formatResult(res.data);
        if (!this.data_list[0]) {
          this.alertActionService.warn("", "notFound");
          return;
        }
        if (this.data_list.length == 1) {
          this.search = this.data_list[0].name;
          this.e_output.emit(this.data_list[0]);
          this.object.setValue(this.data_list[0].value);
          if (this.autocompleteTrigger) this.autocompleteTrigger.closePanel();
        }
        if (this.isRemoveValue) this.search = "";
      });
  }
}
