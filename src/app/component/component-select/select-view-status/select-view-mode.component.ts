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
  selector: "component-select-view-status",
  templateUrl: "./select-view-mode.component.html",
})
export class SelectViewStatusComponent implements OnInit, OnChanges {
  @Input() options: { value: string; label: string }[] = [];
  @Input("input") object!: FormControl;
  @Input() label = "";
  @Input() disabled = false;
  @Output() e_output = new EventEmitter<"wait" | "done" | "reject">();

  // Danh sách trạng thái
  public dataList = [
    { id: "wait", name: "Chờ duyệt" },
    { id: "done", name: "Đã duyệt" },
    { id: "reject", name: "Từ chối" },
  ];

  validator: any = {};

  constructor(private globals: globals) {}

  ngOnInit(): void {
    // Kiểm tra validator
    this.validator = {
      required:
        this.object?.hasValidator?.(Validators.required) ?? false,
    };

    // Khởi tạo FormControl nếu chưa có, mặc định giá trị là "wait"
    if (!this.object) {
      this.object = new FormControl("wait");
    } else if (!this.dataList.some((d) => d.id === this.object.value)) {
      // Nếu giá trị không hợp lệ, đặt mặc định là "wait"
      this.object.setValue("wait");
    }

    // Phát sự kiện ban đầu để đồng bộ với parent
    this.e_output.emit(this.object.value);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["object"] && this.object) {
      // Nếu FormControl thay đổi từ bên ngoài, đảm bảo giá trị hợp lệ
      if (!this.dataList.some((d) => d.id === this.object.value)) {
        this.object.setValue("wait");
        this.e_output.emit("wait");
      }
    }
  }

  onSelectionChange(value: "wait" | "done" | "reject") {
    // Cập nhật giá trị FormControl và phát sự kiện
    if (this.object && this.object.value !== value) {
      this.object.setValue(value);
    }
    this.e_output.emit(value);
  }
}