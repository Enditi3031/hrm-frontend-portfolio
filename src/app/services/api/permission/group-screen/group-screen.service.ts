import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IDataResponse, IOResult, IRequestInfo } from "../../param.interface";
import { SendSocketService } from "../../send_socket.service";
import {
  IGetListByGroupAndScreen,
  IGetListGroupScreen,
} from "./group-screen.key.interface";
import {
  IParamGetListByScreenAndGroup,
  IParamGetListScreenGroup,
  IParamProcessScreenGroup,
} from "./group-screen.params.interface";

@Injectable({ providedIn: "root" })
export class ScreenGroupPermissionService {
  constructor() {}
  // region get_list
  static get_list$(
    data: IParamGetListScreenGroup,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IGetListGroupScreen[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "admin",
        object: "pms_group_screen",
        functNm: "get_list",
      },
      params: [data.last_id, data.key_search, data.group_id, data.module],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const datamap = this.Map_get_list(value.result.proc_data.rows);

        return {
          ...value,
          rowTotal: value.result.proc_data.rowTotal,
          data: datamap.data,
          lastId: datamap.lastId,
        };
      })
    );
  }

  // region get_list_by_group_and_screen
  static get_list_by_group_and_screen$(
    data: IParamGetListByScreenAndGroup,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IGetListByGroupAndScreen[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "admin",
        object: "pms_group_screen",
        functNm: "get_list_by_group_and_screen",
      },
      params: [data.key_search, data.module, data.user_id],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const datamap = this.Map_get_list_by_group_and_screen(
          value.result.proc_data.rows
        );

        return {
          ...value,
          rowTotal: value.result.proc_data.rowTotal,
          data: datamap.data,
          lastId: datamap.lastId,
        };
      })
    );
  }

  // region Map_get_list
  private static Map_get_list(data: IDataResponse[]): {
    data: IGetListGroupScreen[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IGetListGroupScreen = {
        id: item.o_1,
        key_screen: item.o_2,
        name_screen: item.o_3,
        unsigned_name_screen: item.o_4,
        key_module: item.o_5,
        name_module: item.o_6,
        unsigned_name_module: item.o_7,
        client_tp: item.o_8,
        view: item.o_9,
        insert: item.o_10,
        update: item.o_11,
        delete: item.o_12,
        import: item.o_13,
        export: item.o_14,
        router_module: item.o_15,
        router_screen: item.o_16,
      };
      return d;
    });
    return { data: list, lastId: !list.length ? 0 : list[list.length - 1].id };
  }
  // region Map_get_list
  private static Map_get_list_by_group_and_screen(data: IDataResponse[]): {
    data: IGetListByGroupAndScreen[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IGetListByGroupAndScreen = {
        id: item.o_1,
        name: item.o_2,
        code: item.o_3,
        arr_screen_pms: item.o_4,
        status: item.o_5,
      };
      return d;
    });
    return { data: list, lastId: !list.length ? 0 : list[list.length - 1].id };
  }
  // region process
  static process$(
    data: IParamProcessScreenGroup,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "pms_group_screen", functNm: "process" },
      params: [
        data.screen_id,
        data.group_id,
        {
          view: data.view,
          insert: data.insert,
          update: data.update,
          delete: data.delete,
          import: data.import,
          export: data.export,
        },
      ],
      alertActionService: alert,
      alertSuccess: true,
    }).pipe(
      map((value) => {
        return {
          ...value,
          data: { id: value.result.proc_data.rows[0]["o_1"] },
        };
      })
    );
  }
}
