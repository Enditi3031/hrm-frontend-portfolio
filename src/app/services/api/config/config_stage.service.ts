import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { IOResult, IParamGetList, IRequestInfo } from "../param.interface";
import { SendSocketService } from "../send_socket.service";
import { map } from "rxjs/operators";
import { AlertActionService } from "~/component/alert/alert-action/alert-action.service";
import { IParamInsertStage, IStage } from "./config.interface";
import { IDataResponse } from "../param.interface";

@Injectable({ providedIn: "root" })
export class Config_StageService {
  constructor() {}

  static get_list$(
    data: IParamGetList,
    alert?: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: IStage[];
    rowTotal: number;
    lastId: number;
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "config", object: "config_stage", functNm: "get_list" },
      params: [data.lastId, `%${(data.keySearch || "").trim()}%`],
      alertActionService: alert,
    }).pipe(
      map((value) => {
        const data_map = this.Map_get_list(value.result.proc_data.rows);
        return {
          ...value,
          rowTotal: value.result.proc_data.rowTotal,
          data: data_map.data,
          lastId: data_map.lastId,
        };
      })
    );
  }

  static delete$(
    data: { id: number },
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: { id: number };
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "config", object: "config_stage", functNm: "delete" },
      params: [data.id],
      alertActionService: alert,
      alertSuccess: true,
    }).pipe(
      map((value) => {
        return {
          ...value,
          data: { id: (value.result.proc_data.rows[0] || {})["o_1"] },
        };
      })
    );
  }

  static insert$(
    data: IParamInsertStage,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: { id: number };
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "config", object: "config_stage", functNm: "insert" },
      params: [data.code, data.name, data.note, data.color],
      alertActionService: alert,
      alertSuccess: true,
    }).pipe(
      map((value) => {
        return {
          ...value,
          data: { id: (value.result.proc_data.rows[0] || {})["o_1"] },
        };
      })
    );
  }

  static update$(
    data: IParamInsertStage,
    alert: AlertActionService
  ): Observable<{
    requestInfo: IRequestInfo;
    result: IOResult<IDataResponse[]>;
    data: { id: number };
    timeout?: boolean;
  }> {
    return SendSocketService.send$({
      service: { biz: "config", object: "config_stage", functNm: "update" },
      params: [data.code, data.name, data.note, data.color, data.id],
      alertActionService: alert,
      alertSuccess: true,
    }).pipe(
      map((value) => {
        return {
          ...value,
          data: { id: (value.result.proc_data.rows[0] || {})["o_1"] },
        };
      })
    );
  }

  private static Map_get_list(data: IDataResponse[]): {
    data: IStage[];
    lastId: number;
  } {
    const data_map: IStage[] = data.map((item) => {
      return {
        id: item.o_1,
        code: item.o_2,
        name: item.o_3,
        color: item.o_4,
        note: item.o_5,
        update_time: item.o_6,
        update_nm: item.o_7,
      };
    });
    return {
      data: data_map,
      lastId: !data_map.length ? 0 : data_map[data_map.length - 1].last_id,
    };
  }

  //   private static Map_get_by_id(item: IDataResponse): IStage {
  //     return {
  //       last_id: item.o_1,
  //       id: item.o_2,
  //       code: item.o_3,
  //       name: item.o_4,
  //       percent: item.o_5,
  //       type: item.o_6,
  //       note: item.o_7,
  //       update_time: item.o_8,
  //       update_nm: item.o_9,
  //     };
  //   }
}
