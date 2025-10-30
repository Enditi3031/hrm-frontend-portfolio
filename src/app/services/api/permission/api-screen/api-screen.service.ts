import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IDataResponse, IOResult, IRequestInfo } from "../../param.interface";
import { SendSocketService } from "../../send_socket.service";
import {
  IParamChangePermissionScreenApi,
  IParamGetListScreenApi,
  IParamInsertScreenApi,
  IParamUpdateScreenApi,
} from "./api-screen.params.interface";
import { IGetListApiScreen } from "./api-screen.key.interface";

@Injectable({ providedIn: "root" })
export class ScreenApiPermissionService {
  constructor() {}
  // region get_list
  static get_list$(
    data: IParamGetListScreenApi,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IGetListApiScreen[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "pms_api_screen", functNm: "get_list" },
      params: [data.last_id, data.key_search, data.screen_id],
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

  // region Map_get_list
  private static Map_get_list(data: IDataResponse[]): {
    data: IGetListApiScreen[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IGetListApiScreen = {
        id: item.o_1,
        biz: item.o_2,
        object: item.o_3,
        function: item.o_4,
        action_type: item.o_5,
        check_permission: item.o_6,
        name_screen: item.o_7,
        key_screen: item.o_8,
        unsigned_name_screen: item.o_9,
        key_module: item.o_10,
        name_module: item.o_11,
        unsigned_name_module: item.o_12,
      };
      return d;
    });
    return { data: list, lastId: !list.length ? 0 : list[list.length - 1].id };
  }
  // region insert
  static insert$(
    data: IParamInsertScreenApi,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "pms_api_screen", functNm: "insert" },
      params: [data.screen_id, data.api_id, data.check_permission],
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
  // region delete
  static delete$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "pms_api_screen", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    }).pipe(
      map((value) => {
        return {
          ...value,
        };
      })
    );
  }
  // region delete
  static change_permission$(
    data: IParamChangePermissionScreenApi,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "admin",
        object: "pms_api_screen",
        functNm: "change_permission",
      },
      params: [data.id, data.check_permission],
      alertActionService: alert,
      alertSuccess: true,
    }).pipe(
      map((value) => {
        return {
          ...value,
        };
      })
    );
  }
}
