import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ElementRef,
  ViewChild,
} from "@angular/core";
import { FormControl, Validators } from "@angular/forms";
import { globals } from "./../../../common-globals";
import { TranslateService } from "@ngx-translate/core";
import { finalize, take } from "rxjs/operators";

import { IAllowance } from "~/services/api/config";
import { Config_AllowanceService } from "~/services/api/config/config_allowance.service";

@Component({
  selector: "component-select-checkbox",
  templateUrl: "./select-checkbox.component.html",
})
export class SelectCheckboxAllowanceComponent implements OnInit, OnChanges {
  constructor(private globals: globals, private translate: TranslateService) {}

  @Input("input") object: FormControl;
  @Input() label = "";
  @Input() disabled = false;
  @Input() isAddNull = false;
  @Input() defaultValue: number[] = [];
  @Output() e_output = new EventEmitter<IAllowance[]>();

  public dataList: IAllowance[] = [];
  public selectedAllowances: IAllowance[] = [];
  public isDropdownOpen = false;
  public dropdownWidth = 0;

  @ViewChild("dropdownContainer", { static: false })
  dropdownContainer!: ElementRef;
  validator: any = {};

  ngOnInit(): void {
    this.loadAllowances();
    this.validator = {
      required: this.object?.hasValidator(Validators.required) || false,
    };

    if (this.defaultValue && this.defaultValue.length > 0) {
      this.setDefaultSelection(this.defaultValue);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["defaultValue"] && !changes["defaultValue"].firstChange) {
      this.setDefaultSelection(changes["defaultValue"].currentValue);
    }
  }

  loadAllowances = () => {
    Config_AllowanceService.get_list$({
      lastId: this.globals.lastIdDefault,
      keySearch: "",
      start_date: "",
      end_date: ""
    })
      .pipe(
        take(1),
        finalize(() => {})
      )
      .subscribe((res) => {
        this.dataList = res.data || [];

        if (this.isAddNull) {
          this.dataList = [
            
            ...this.dataList,
          ];
        }

        this.restoreSelectionFromControl();
      });
  };

  restoreSelectionFromControl = () => {
    const controlValue = this.object?.value;
    if (controlValue && Array.isArray(controlValue)) {
      this.selectedAllowances = this.dataList.filter((item) =>
        controlValue.includes(item.id)
      );
    }
  };

  setDefaultSelection = (ids: number[]) => {
    this.selectedAllowances = this.dataList.filter((item) =>
      ids.includes(item.id)
    );
    this.updateControlValue();
    this.emitSelection();
  };

  toggleDropdown = () => {
    if (this.disabled) return;

    this.isDropdownOpen = !this.isDropdownOpen;

    if (this.isDropdownOpen) {
      setTimeout(() => {
        const inputElement =
          this.dropdownContainer?.nativeElement?.parentElement?.querySelector(
            "mat-form-field"
          );
        if (inputElement) {
          this.dropdownWidth = inputElement.offsetWidth;
        }
      }, 0);
    }
  };

  closeDropdown = () => {
    this.isDropdownOpen = false;
  };

  toggleAllowance = (allowance: IAllowance, isChecked: boolean) => {
    if (isChecked) {
      if (!this.selectedAllowances.find((item) => item.id === allowance.id)) {
        this.selectedAllowances.push(allowance);
      }
    } else {
      this.selectedAllowances = this.selectedAllowances.filter(
        (item) => item.id !== allowance.id
      );
    }

    this.updateControlValue();
    this.emitSelection();
  };

  isSelected = (id: number): boolean => {
    return this.selectedAllowances.some((item) => item.id === id);
  };

  selectAll = () => {
    if (this.disabled) return;

    this.selectedAllowances = [
      ...this.dataList.filter((item) => item.id !== 0),
    ];
    this.updateControlValue();
    this.emitSelection();
  };

  clearAll = () => {
    this.selectedAllowances = [];
    this.updateControlValue();
    this.emitSelection();
  };

  updateControlValue = () => {
    if (this.object) {
      const selectedIds = this.selectedAllowances.map((item) => item.id);
      this.object.setValue(selectedIds, { emitEvent: false });
    }
  };

  emitSelection = () => {
    this.e_output.emit(this.selectedAllowances);
  };

  private getTranslatedText(key: string): string {
    return this.translate.instant(key);
  }

  get displayText(): string {
    if (!this.selectedAllowances.length) {
        return '';
    }
    
    if (this.selectedAllowances.length === 1) {
        return this.selectedAllowances[0].name;
    }
    
    const totalAllowances = this.dataList.length - (this.isAddNull ? 1 : 0);
    if (this.selectedAllowances.length === totalAllowances) {
        const allowancesSelectedAll = this.getTranslatedText('allowances_selected_all');
        return `${this.selectedAllowances.length} ${allowancesSelectedAll}`;
    }
    
    const allowancesSelected = this.getTranslatedText('allowances_selected');
    return `${this.selectedAllowances.length} ${allowancesSelected}`;
};
}
