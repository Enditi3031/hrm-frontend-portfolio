import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'component-select-date',
  templateUrl: './select-date.component.html',
})
export class SelectDateComponent implements OnInit {
  @Input('input') object!: FormControl;
  @Input() label: string = 'Chọn ngày';
  @Input() disabled = false;
  @Input() width: string = 'auto'; // Thêm input để điều chỉnh width
  @Input() height: string = 'auto'; // Thêm input để điều chỉnh height
  @Input() appearance: 'fill' | 'outline' = 'outline'; // Thêm input để điều chỉnh appearance
  @Input() placeholder: string = ''; // Thêm placeholder
  @Output() e_output = new EventEmitter<Date>();
  
  validator: any = {};

  ngOnInit(): void {
    if (!this.object) {
      this.object = new FormControl(new Date());
    }
    this.validator = {
      required:
        (this.object && (this.object as any).hasValidator
          ? (this.object as any).hasValidator(Validators.required)
          : false) || false,
    };
  }

  onDateChange(date: Date | null) {
    if (date) {
      this.e_output.emit(date);
    }
  }

  // Getter để tạo style động
  get fieldStyle() {
    const style: any = {};
    if (this.width !== 'auto') {
      style.width = this.width;
    }
    if (this.height !== 'auto') {
      style.height = this.height;
    }
    return style;
  }
}