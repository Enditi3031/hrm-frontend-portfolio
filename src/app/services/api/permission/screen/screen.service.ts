import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IGetListScreen, IGetListSearchScreen } from "./screen.key.interface";
import {
  IParamChangePermission,
  IParamGetListScreen,
  IParamInsertScreen,
  IParamUpdateScreen,
} from "./screen.params.interface";
import { IDataResponse, IOResult, IRequestInfo } from "../../param.interface";
import { SendSocketService } from "../../send_socket.service";

@Injectable({ providedIn: "root" })
export class ScreenApiService {
  constructor() {}

  // region get_list
  static get_list$(
    data: IParamGetListScreen,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IGetListScreen[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "pms_screen", functNm: "get_list" },
      params: [data.last_id, data.key_search || "", data.module || ""],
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
  static get_list_search$(
    data: { key_search: string },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IGetListSearchScreen[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: {
        biz: "admin",
        object: "pms_screen",
        functNm: "get_list_search",
      },
      params: [data.key_search],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const datamap = this.Map_get_list_search(value.result.proc_data.rows);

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
      service: { biz: "admin", object: "pms_screen", functNm: "delete" },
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
      service: { biz: "admin", object: "pms_screen", functNm: "insert" },
      params: [
        data.key_screen,
        data.name_screen,
        data.key_module,
        data.name_module,
        data.router_module,
        data.router_screen,
        data.is_only_admin,
        {
          view: data.view,
          insert: data.insert,
          update: data.update,
          delete: data.delete,
          import: data.import,
          export: data.export,
        },
        data.notify_yn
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
      service: { biz: "admin", object: "pms_screen", functNm: "update" },
      params: [
        data.id,
        data.key_screen,
        data.name_screen,
        data.key_module,
        data.name_module,
        data.router_module,
        data.router_screen,
        data.is_only_admin,
        {
          view: data.view,
          insert: data.insert,
          update: data.update,
          delete: data.delete,
          import: data.import,
          export: data.export,
        },
        data.notify_yn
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
        object: "pms_screen",
        functNm: "change_permission",
      },
      params: [
        data.id,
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
    data: IGetListScreen;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "pms_screen", functNm: "get_by_id" },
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
  private static Map_get_by_id(item: IDataResponse): IGetListScreen {
    return {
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
      create_name: item.o_15,
      create_time: item.o_16,
      update_name: item.o_17,
      update_time: item.o_18,
      router_module: item.o_19,
      router_screen: item.o_20,
      is_only_admin: item.o_21,
    };
  }

  // region Map_get_list
  private static Map_get_list(data: IDataResponse[]): {
    data: IGetListScreen[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IGetListScreen = {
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
        create_name: item.o_15,
        create_time: item.o_16,
        update_name: item.o_17,
        update_time: item.o_18,
        router_module: item.o_19,
        router_screen: item.o_20,
        is_only_admin: item.o_21,
      };
      return d;
    });
    return { data: list, lastId: !list.length ? 0 : list[list.length - 1].id };
  }
  // region Map_get_list
  private static Map_get_list_search(data: IDataResponse[]): {
    data: IGetListSearchScreen[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IGetListSearchScreen = {
        key_module: item.o_1,
        name_module: item.o_2,
        unsigned_name_module: item.o_3,
        router_module: item.o_4,
        list_screen: item.o_5,
      };
      return d;
    });
    return { data: list, lastId: 0 };
  }
}
