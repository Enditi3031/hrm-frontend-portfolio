import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from "@angular/core";
import { FormControl } from "@angular/forms";
import { MatDialog } from "@angular/material/dialog";
import { ActivatedRoute } from "@angular/router";
import { Subscription } from "rxjs";
import { debounceTime } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { ComponentAlertDialog } from "~/component/alert/alert-dialog/alert-dialog.component";
import { ConfigGroupGetList } from "~/utils/constant/key/config";
import { permission_service } from "~/utils/constant/service/permission";
import { IO } from "~/utils/sendRequest";
import { ProcessComponent } from "./process/process.component";

interface ListParams {
  lastId?: number;
  keySearch?: string;
  type?: string;
}

@Component({
  selector: "app-group-permission-component",
  templateUrl: "./group-permission.component.html",
  styleUrls: ["./group-permission.component.scss"],
})
export class ListGroupPermissionComponent implements OnInit, OnChanges {
  @Input() permissionLevel: string = "0";
  @Output() selectingGroup = new EventEmitter<any>();

  constructor(
    private dialog: MatDialog,
    private activatedRoute: ActivatedRoute,
    private serviceAlert: AlertActionService
  ) {}

  loading: boolean = true;
  keys = ConfigGroupGetList;
  subs = new Subscription();
  groups: string[] = [];
  selectedGroup: any;
  key_search: FormControl = new FormControl("");
  params: any = {};

  ngOnInit() {
    this.subs.add(
      this.activatedRoute.url
        .pipe(debounceTime(500))
        .subscribe((params: any) => {
          this.onSearch();
          this.loading = false;
        })
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["permissionLevel"]) {
      this.onSearch();
    }
  }

  selectGroup(group: any): void {
    this.selectedGroup = group;
    this.selectingGroup.emit(group);
  }

  onSearch() {
    const params: ListParams = {
      keySearch: this.key_search.value,
    };
    this.getList(params);
  }

  clickDelete(item: any, index: number): void {
    let dialogRef = this.dialog.open(ComponentAlertDialog, {
      width: "450px",
      data: {
        message: "alertDelete",
        action: "delete",
        params: {
          titleMessage: "land",
          name: item[ConfigGroupGetList.name],
        },
        icon: "question_mark",
      },
    });
    dialogRef.afterClosed().subscribe((result: any) => {
      if (result && result == true) {
        this.deleteSubmit(item[ConfigGroupGetList.id], index);
      }
    });
  }

  onProcess(item: any = {}): void {
    let dialogRef = this.dialog.open(ProcessComponent, {
      width: "450px",
      data: {
        id: item[ConfigGroupGetList.id],
        data: item,
        permission_level: this.permissionLevel,
      },
    });
    dialogRef.afterClosed().subscribe((result: any) => {
      if (result && result == true) {
        this.onSearch();
      }
    });
  }

  getList(params: ListParams = {}): void {
    console.log(
      "🚀 ~ ListPermissionComponent ~ getList ~ this.permissionLevel:",
      this.permissionLevel
    );
    IO.sendRequest(
      permission_service.get_groups,
      [this.permissionLevel],
      this.callBackGetList,
      true,
      this.timeOutFunct
    );
  }

  timeOutFunct(e: any) {
    this.loading = false;
    this.serviceAlert.errorTimeout();
  }

  callBackGetList = (requestInfo: any, result: any) => {
    this.loading = false;
    if (+result["proc_status"] == 1) {
      const data: any[] = result["proc_data"]["rows"];
      // const sortedData = data.sort((a: any, b: any) => {
      //   return a[ConfigGroupGetList.name].localeCompare(
      //     b[ConfigGroupGetList.name]
      //   );
      // });
      console.log("data callBackGetList", data);
      this.groups = data;
      return;
    }
    this.serviceAlert.error(result["proc_message"]);
  };

  deleteSubmit(id: number, index: number): void {
    IO.sendRequest(
      permission_service.delete_group,
      [id],
      this.callBackDeleteSubmit,
      true,
      this.timeOutFunct
    );
  }

  callBackDeleteSubmit = (requestInfo: any, result: any) => {
    let message = result["proc_message"];
    if (+result["proc_status"] == 1) {
      this.serviceAlert.success(message);
      this.onSearch();
    } else {
      this.serviceAlert.error(message);
    }
  };
}
