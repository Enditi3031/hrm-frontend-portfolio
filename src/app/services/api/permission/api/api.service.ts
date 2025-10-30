import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IGetListApi, IGetListSearchScreen } from "./api.key.interface";
import {
  IParamChangePermission,
  IParamGetListApi,
  IParamGetListNotOnScreenApi,
  IParamInsertScreen,
  IParamUpdateScreen,
} from "./api.params.interface";
import { IDataResponse, IOResult, IRequestInfo } from "../../param.interface";
import { SendSocketService } from "../../send_socket.service";

@Injectable({ providedIn: "root" })
export class ApiPermissionService {
  constructor() {}

  // region get_list
  static get_list$(
    data: IParamGetListApi,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IGetListApi[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "pms_api", functNm: "get_list" },
      params: [
        data.last_id,
        data.key_search,
        data.biz,
        data.object,
        data.action_type,
      ],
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
  // region get_list_not_on_screen
  static get_list_not_on_screen$(
    data: IParamGetListNotOnScreenApi,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IGetListApi[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "admin",
        object: "pms_api",
        functNm: "get_list_not_on_screen",
      },
      params: [
        data.last_id,
        data.key_search,
        data.biz,
        data.object,
        data.action_type,
        data.screen_id,
      ],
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
  // region get_list_biz
  static get_list_biz$(
    data: { key_search: string },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: { biz: string }[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "pms_api", functNm: "get_list_biz" },
      params: [data.key_search],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const datamap = this.Map_get_list_biz(value.result.proc_data.rows);

        return {
          ...value,
          rowTotal: value.result.proc_data.rowTotal,
          data: datamap.data,
          lastId: datamap.lastId,
        };
      })
    );
  }
  // region get_list_biz
  static get_list_object$(
    data: { key_search: string },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: { object: string }[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "pms_api", functNm: "get_list_object" },
      params: [data.key_search],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const datamap = this.Map_get_list_object(value.result.proc_data.rows);

        return {
          ...value,
          rowTotal: value.result.proc_data.rowTotal,
          data: datamap.data,
          lastId: datamap.lastId,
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
      service: { biz: "admin", object: "pms_api", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }
  // region insert
  static insert$(
    data: IParamInsertScreen,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "pms_api", functNm: "insert" },
      params: [
        data.biz,
        data.object,
        data.function,
        data.action_type,
        data.check_permission,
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
  // region update
  static update$(
    data: IParamUpdateScreen,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "pms_api", functNm: "update" },
      params: [
        data.id,
        data.biz,
        data.object,
        data.function,
        data.action_type,
        data.check_permission,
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

  // region change_permission
  static change_permission$(
    data: IParamChangePermission,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "admin",
        object: "pms_api",
        functNm: "change_permission",
      },
      params: [data.id, data.check_permission],
      alertActionService: alert,
      alertSuccess: true,
    });
  }

  // region get_by_id
  static get_by_id$(
    data: {
      id: number;
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IGetListApi;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "pms_api", functNm: "get_by_id" },
      params: [data.id],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        return {
          ...value,
          data: this.Map_get_by_id(value.result.proc_data.rows[0]),
        };
      })
    );
  }

  // region Map_get_by_id
  private static Map_get_by_id(item: IDataResponse): IGetListApi {
    return {
      id: item.o_1,
      biz: item.o_2,
      object: item.o_3,
      function: item.o_4,
      action_type: item.o_5,
      check_permission: item.o_6,
      create_name: item.o_7,
      create_time: item.o_8,
      update_name: item.o_9,
      update_time: item.o_10,
    };
  }

  // region Map_get_list
  private static Map_get_list(data: IDataResponse[]): {
    data: IGetListApi[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IGetListApi = {
        id: item.o_1,
        biz: item.o_2,
        object: item.o_3,
        function: item.o_4,
        action_type: item.o_5,
        check_permission: item.o_6,
        create_name: item.o_7,
        create_time: item.o_8,
        update_name: item.o_9,
        update_time: item.o_10,
      };
      return d;
    });
    return { data: list, lastId: !list.length ? 0 : list[list.length - 1].id };
  }
  // region Map_get_list
  private static Map_get_list_biz(data: IDataResponse[]): {
    data: { biz: string }[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: { biz: string } = {
        biz: item.o_1,
      };
      return d;
    });
    return { data: list, lastId: 0 };
  }
  // region Map_get_list
  private static Map_get_list_object(data: IDataResponse[]): {
    data: { object: string }[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: { object: string } = {
        object: item.o_1,
      };
      return d;
    });
    return { data: list, lastId: 0 };
  }
}
