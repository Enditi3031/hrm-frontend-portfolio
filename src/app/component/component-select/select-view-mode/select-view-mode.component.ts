import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from "@angular/core";
import { FormControl, Validators } from "@angular/forms";
import { globals } from "../../../common-globals";

@Component({
  selector: "component-select-view-mode",
  templateUrl: "./select-view-mode.component.html",
})
export class SelectViewModeComponent implements OnInit, OnChanges {
  @Input() options: { value: string; label: string }[] = [];
  @Input("input") object!: FormControl;
  @Input() label = "";
  @Input() disabled = false;
  @Output() e_output = new EventEmitter<string>();
  @Input() dataList: any[] = [];

  validator: any = {};

  constructor(private globals: globals) {}

  ngOnInit(): void {
    this.validator = {
      required:
        (this.object && (this.object as any).hasValidator
          ? (this.object as any).hasValidator(Validators.required)
          : false) || false,
    };

    if (!this.object) {
      this.object = new FormControl(this.getDefaultValue());
    } else {
      if (
        !this.object.value ||
        !this.dataList.some((d) => d.id === this.object.value)
      ) {
        const defaultValue = this.getDefaultValue();
        this.object.setValue(defaultValue);
      }
    }

    this.e_output.emit(this.object.value);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["object"] && this.object) {
      if (
        !this.object.value ||
        !this.dataList.some((d) => d.id === this.object.value)
      ) {
        const defaultValue = this.getDefaultValue();
        this.object.setValue(defaultValue);
        this.e_output.emit(defaultValue);
      }
    }

    if (changes["dataList"] && this.dataList.length > 0 && this.object) {
      if (
        !this.object.value ||
        !this.dataList.some((d) => d.id === this.object.value)
      ) {
        const defaultValue = this.getDefaultValue();
        this.object.setValue(defaultValue);
        this.e_output.emit(defaultValue);
      }
    }
  }

  onSelectionChange(value: string) {
    if (this.object && this.object.value !== value) {
      this.object.setValue(value);
    }
    this.e_output.emit(value);
  }

  private getDefaultValue(): string {
    if (this.dataList && this.dataList.length > 0) {
      const allOption = this.dataList.find((d) => d.id === "all");
      if (allOption) {
        return allOption.id;
      }

      return this.dataList[0]?.id || "";
    }

    return "month";
  }
}
