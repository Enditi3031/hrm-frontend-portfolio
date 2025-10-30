import { TranslateService } from '@ngx-translate/core';
import { Component, Inject, OnDestroy, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";
import { Subscription } from "rxjs";
import { finalize, take } from "rxjs/operators";
import { routerList } from "~/app-core/router";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ScreenListPermissionService } from "~/project-component/screen-list-permission/screen-list-permission.service";
import { IGetListScreen } from "~/services/api/permission/screen/screen.key.interface";
import { ScreenApiService } from "~/services/api/permission/screen/screen.service";

@Component({
  selector: "app-process-component",
  templateUrl: "./process.component.html",
})
export class ProcessComponent implements OnInit, OnDestroy {
  public fm: FormGroup;

  constructor(
    public globals: globals,
    public fmBuilder: FormBuilder,
    private serviceAlert: AlertActionService,
    public dialogRef: MatDialogRef<ProcessComponent>,
    public service: ScreenListPermissionService,
    public translateService:TranslateService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  public module = routerList.map((item)=>{
    return {
      value:item.key,
      name:this.translateService.instant(item.title) ,
      link: item.link
    }
  });
  loading: boolean = true;
  subs = new Subscription();
  public id: number = 0;
  deviceTypes = [
    { value: "01", name: "mobile" },
    { value: "04", name: "website" },
  ];
  //----------------ENUM VARIABLES----------------
  readonly TIMEOUT_VALUE = 10000;
  params: any = {};

  ngOnInit() {
    this.id = this.data.id || 0;
    this.fmConfig(this.data.data);
    this.loading = false;
    this.fm.controls.module_key.valueChanges.subscribe((value) => {
      const moduleSelect = this.module.filter((row) => row.value === value)[0];
      // this.fm.controls.link.setValue(moduleSelect.link);
      this.fm.controls.module_name.setValue(moduleSelect.name);
    });
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  fmConfig(item: Partial<IGetListScreen>) {
    let module_value = {};
    if (item) {
      module_value = {
        keys: item["key_module"],
        link: item["router_module"],
      };
    }
    this.fm = this.fmBuilder.group({
      client_tp: [item["client_tp"] || "04", [Validators.required]],
      module_key: [item["key_module"] || "", [Validators.required]],
      module_name: [item["name_module"] || "", [Validators.required]],
      screen_key: [item["key_screen"] || "", [Validators.required]],
      screen_name: [item["name_screen"] || "", [Validators.required]],
      link: [item["router_module"] || "", []],
      linkScreen: [item["router_screen"] || "", [Validators.required]],
      is_only_admin: [
        item["is_only_admin"] == "1" ? true : false,
        [Validators.required],
      ],
      view: [item["view"] === "0" ? false : true, []],
      insert: [item["insert"] === "1", []],
      update: [item["update"] === "1", []],
      delete: [item["delete"] === "1", []],
      import: [item["import"] === "1", []],
      export: [item["export"] === "1", []],
      notify_yn: [item["export"] === "1", []],
    });

    if(item.key_module && !item.name_module){
      const moduleSelect = this.module.find((row) => row.value === item.key_module);
      if(moduleSelect) this.fm.controls.module_name.setValue(moduleSelect.name)
    }
  }

  process() {
    if (this.id > 0) this.update();
    else this.insert();
  }
  //--------------------------API FUNCTION--------------------------
  processFlag = false;
  update(): void {
    if (this.processFlag) return;
    this.processFlag = true;
    const value = this.fm.value;
    console.log("value", value);
    const moduleSelect = this.module.filter(
      (row) => row.value === value.module_key
    )[0];
    this.params = {
      id: this.id,
      key_screen: value.screen_key,
      name_screen: value.screen_name,
      key_module: value.module_key,
      name_module: value.module_name,
      router_module: moduleSelect.link,
      router_screen: value.linkScreen,
      is_only_admin: value.is_only_admin ? "1" : "0",
      view: value.view ? "1" : "0",
      insert: value.insert ? "1" : "0",
      update: value.update ? "1" : "0",
      delete: value.delete ? "1" : "0",
      import: value.import ? "1" : "0",
      export: value.export ? "1" : "0",
    };
    ScreenApiService.update$(this.params, this.serviceAlert)
      .pipe(
        take(1),
        finalize(() => {
          this.service.reload();
          this.processFlag = false;
        })
      )
      .subscribe((res) => {
        this.dialogRef.close(true);
      });
  }

  insert(): void {
    if (this.processFlag) return;
    this.processFlag = true;
    const value = this.fm.value;
    const moduleSelect = this.module.filter(
      (row) => row.value === value.module_key
    )[0];
    this.params = {
      key_screen: value.screen_key,
      name_screen: value.screen_name,
      key_module: value.module_key,
      name_module: value.module_name,
      router_module: moduleSelect.link,
      router_screen: value.linkScreen,
      view: value.view ? "1" : "0",
      insert: value.insert ? "1" : "0",
      update: value.update ? "1" : "0",
      delete: value.delete ? "1" : "0",
      import: value.import ? "1" : "0",
      export: value.export ? "1" : "0",
      is_only_admin: value.is_only_admin ? "1" : "0",
      notify_yn: value.notify_yn ? "1" : "0",
    };
    ScreenApiService.insert$(this.params, this.serviceAlert)
      .pipe(
        take(1),
        finalize(() => {
          this.processFlag = false;
        })
      )
      .subscribe((res) => {
        this.service.reload();
        this.dialogRef.close(true);
      });
  }
}
