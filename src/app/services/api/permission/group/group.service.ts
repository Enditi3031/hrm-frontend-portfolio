import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IDataResponse, IOResult, IRequestInfo } from "../../param.interface";
import { SendSocketService } from "../../send_socket.service";
import { IGetListGroup } from "./group.key.interface";
import {
  IParamGetListGroup,
  IParamInsertGroup,
  IParamUpdateGroup,
} from "./group.params.interface";

@Injectable({ providedIn: "root" })
export class GroupPermissionService {
  constructor() {}

  // region get_list
  static get_list$(
    data: IParamGetListGroup,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IGetListGroup[];
    lastId: number;
    rowTotal: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "pms_group", functNm: "get_list" },
      params: [data.last_id, data.key_search],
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
      service: { biz: "admin", object: "pms_group", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    });
  }
  // region insert
  static insert$(
    data: IParamInsertGroup,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "pms_group", functNm: "insert" },
      params: [data.code, data.name],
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
    data: IParamUpdateGroup,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "pms_group", functNm: "update" },
      params: [data.id, data.code, data.name],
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

  // region get_by_id
  static get_by_id$(
    data: {
      id: number;
    },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IGetListGroup;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "admin", object: "pms_group", functNm: "get_by_id" },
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
  private static Map_get_by_id(item: IDataResponse): IGetListGroup {
    return {
      id: item.o_1,
      code: item.o_2,
      name: item.o_3,
      create_name: item.o_4,
      create_time: item.o_5,
      update_name: item.o_6,
      update_time: item.o_7,
    };
  }

  // region Map_get_list
  private static Map_get_list(data: IDataResponse[]): {
    data: IGetListGroup[];
    lastId: number;
  } {
    const list = data.map((item) => {
      const d: IGetListGroup = {
        id: item.o_1,
        code: item.o_2,
        name: item.o_3,
        create_name: item.o_4,
        create_time: item.o_5,
        update_name: item.o_6,
        update_time: item.o_7,
      };
      return d;
    });
    return { data: list, lastId: !list.length ? 0 : list[list.length - 1].id };
  }
}
