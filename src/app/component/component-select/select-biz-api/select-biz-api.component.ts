import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { globals } from "src/app/common-globals";
import { EventEmitter, OnChanges, SimpleChanges } from "@angular/core";
import { Output } from "@angular/core";
import { Component, Input, OnInit } from "@angular/core";
import { FormControl, Validators } from "@angular/forms";
import { finalize, take } from "rxjs/operators";
import { ApiPermissionService } from "~/services/api/permission/api/api.service";
@Component({
  selector: "component-select-biz-api",
  templateUrl: "./select-biz-api.component.html",
})
export class BizApiComponent implements OnInit, OnChanges {
  constructor(private alertActionService: AlertActionService) { }

  @Input("input") object: FormControl = new FormControl();
  @Input() data_list: { biz: string }[] = [];
  @Input() disabled = false;
  @Output() e_output = new EventEmitter<{ biz: string }>();
  validator: any = {};

  ngOnInit(): void {
    this.send();
    this.validator = {
      required: this.object?.hasValidator(Validators.required) || false,
    };
  }

  ngOnChanges(changes: SimpleChanges): void { }

  send = () => {
    ApiPermissionService.get_list_biz$({ key_search: "" }, this.alertActionService)
      .pipe(take(1), finalize(() => { }))
      .subscribe((res) => { this.data_list = res.data; });
  };
}