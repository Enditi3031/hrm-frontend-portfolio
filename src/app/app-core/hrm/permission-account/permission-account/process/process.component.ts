import { ChangeDetectorRef, Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { ActivatedRoute, Router } from "@angular/router";
import { Subject, Subscription } from "rxjs";
import { debounceTime, finalize, take } from "rxjs/operators";
import { globals } from "~/common-globals";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ComponentLoadingDialog } from "~/component/alert/loading-dialog/alert-message.component";
import { Hrm_StaffService } from "~/services/api/hrm";
import { IParamGetListByScreenAndGroup } from "~/services/api/permission/group-screen/group-screen.params.interface";
import { ScreenGroupPermissionService } from "~/services/api/permission/group-screen/group-screen.service";
import { keys, keysTable } from "../index.enum";
import { Admin_AccountService } from "~/services/api/admin/account.service";
import { IAccountPms } from "~/services/api/admin";
@Component({
  selector: "app-process",
  templateUrl: "./process.component.html",
  styleUrls: ["./process.component.scss"],
})
export class ProcessComponent implements OnInit {
  private connect: Subscription;

  public loading: boolean = true;

  public formGroup: FormGroup;

  public $keySearch = new Subject<string>();

  public id: number = 0;

  readonly keyID: any = keys;

  private subs = new Subscription();

  valueSearch = "";

  account: any = {};

  constructor(
    public fbInfo: FormBuilder,
    public activatedRoute: ActivatedRoute,
    public globals: globals,
    public router: Router,
    public dialog: MatDialog,
    public cdr: ChangeDetectorRef,
    private serviceAlert: AlertActionService
  ) {}

  public configFlag = false;
  onOpenLoading() {
    this.dialog.open(ComponentLoadingDialog, {});
  }
  onCloseLoading() {
    this.dialog.closeAll();
    this.configFlag = false;
  }

  readonly keys: any = keysTable;

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  ngOnInit() {
    this.getList();
    this.fmInfoConfig();
    this.formGroup.controls.customer.valueChanges
      .pipe(debounceTime(1000)) // Debounce cho 1000ms (1 giây)
      .subscribe((newValue) => {
        this.getList({ keySearch: newValue });
      });
  }

  fmInfoConfig(item: any = "") {
    item = item && typeof item === "object" ? item : {};

    let config: any = {
      account: ["", []],
    };

    this.formGroup = this.fbInfo.group(config);
    this.loading = false;
  }

  // end

  configPermissionAccount(data: any) {
    this.getList({});
  }

  // //============================== GET CUSTOMER ===============================
  selectedCustomer(cus: any) {
    console.log(cus);

    this.account = cus;
    this.getListGroupPermission(cus["account_id"]);
  }

  public dataList = [];
  public loadingAccount = false;
  public total = 0;
  public lastId = 0;

  getList = (
    sendParams: Partial<{
      lastId: number;
      keySearch: string;
    }> = {}
  ) => {
    const params: {
      lastId: number;
      keySearch: string;
    } = {
      lastId: sendParams.lastId || 999999999999999999,
      keySearch: sendParams.keySearch || "",
    };
    Admin_AccountService.get_list$(params, this.serviceAlert)
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe((res) => {
        this.dataList = res.data;
        this.total = res.rowTotal;
        this.lastId = res.lastId;
      });
  };
  callBackSubmitCustomer = (requestInfo: any, result: any) => {
    this.loadingAccount = false;
    const message = result.message;
    if (+result["proc_status"] == 1) {
      // Xử lý thành công
      this.dataList = result["proc_data"]["rows"];
      this.total = result["proc_data"]["rowTotal"];
      console.log(this.dataList);
    } else {
      this.serviceAlert.error(message);
    }
  };
  timeOutFunctCustomer = (result: any) => {
    this.loadingAccount = false;
    this.serviceAlert.errorTimeout();
  };
  // //============================== GET ORDER BY CUSTUMER===============================
  public dataListOrderByCustomer = [];
  public dataListOrderRef = [];
  public loadingOrderByCustomer = false;
  public totalOrderByCustomer = 0;

  // //============================== GET ORDER BY CUSTUMER===============================
  public dataListGroupPermission = [];
  public dataListGroupPermissionRef = [];

  public loadingGroupPermission = false;
  public totalContract = 0;

  getListGroupPermission(accountId: number = this.account["id"] || 0) {
    this.loadingGroupPermission = true;
    const sendParams: IParamGetListByScreenAndGroup = {
      key_search: "",
      module: "all",
      user_id: accountId,
    };
    if (!this.configFlag) this.onOpenLoading();
    ScreenGroupPermissionService.get_list_by_group_and_screen$(
      sendParams,
      this.serviceAlert
    )
      .pipe(
        take(1),
        finalize(() => {
          this.loading = false;
          this.onCloseLoading();
        })
      )
      .subscribe((res) => {
        this.dataListGroupPermission = res.data;
        this.dataListGroupPermissionRef = res.data;
      });
  }
  callBackSubmitContract = (requestInfo: any, result: any) => {
    this.loadingGroupPermission = false;
    const message = result.proc_message;
    if (+result["proc_status"] == 1) {
      // Xử lý thành công
      const convertData = result["proc_data"]["rows"];
      this.dataListGroupPermission = convertData;
      this.dataListGroupPermissionRef = convertData;
    } else {
      this.serviceAlert.error(message);
    }
    this.onCloseLoading();
  };
  timeOutFunctContract = (result: any) => {
    this.loadingGroupPermission = false;
    this.onCloseLoading();
    this.serviceAlert.errorTimeout();
  };
  // //============================== END GET ORDER BY CUSTUMER ===============================

  timeOutFunct = (reqInfo: any) => {
    this.loading = false;
    this.serviceAlert.errorTimeout();
  };
}
